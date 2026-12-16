// Read-only verification for the skills CLI's copy layout. No subprocesses or network.
import { createHash } from 'node:crypto'
import { lstatSync, readdirSync, readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

const clients = ['codex', 'claude-code', 'cursor']
const setup = 'setup-skills-tools'
const start = '<!-- skills-tools:begin -->'
const end = '<!-- skills-tools:end -->'
const usage = `node verify-install.mjs [--agent codex|claude-code|cursor] [--files-only]
  [--source CHECKOUT] [--project DIRECTORY] [--skill NAME] [--cursor-rules TEXT_FILE]
Repeat --agent to select clients (default: all). Repeat --skill for a subset.
--project and --skill imply --files-only. Without --source, verify against the
installation lock. Exit 0: requested file checks passed, 1: failure, 2: manual check pending.`

function check(condition, message) {
  if (!condition) throw new Error(message)
}

// Avoid printing absolute paths, user instructions or lock contents on failure.
function reason(error) {
  if (error.code === 'ENOENT') return 'missing'
  return error.code || error.message
}

function readText(file) {
  check(lstatSync(file).isFile(), 'expected a regular file, not a link')
  return readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replaceAll('\r\n', '\n')
}

function managedBlock(text) {
  const lines = text.split('\n')
  const markers = lines.filter(line => line.includes('<!-- skills-tools:'))
  const first = lines.indexOf(start)
  const last = lines.indexOf(end)
  check(markers.length === 2 && first >= 0 && first < last, 'missing, duplicate or malformed managed block')
  return lines.slice(first, last + 1).join('\n')
}

function inventory(root, checkout) {
  const dir = join(root, setup)
  for (const path of [dir, join(dir, 'references')]) {
    check(lstatSync(path).isDirectory(), 'expected a copied setup directory')
  }
  const text = readText(join(dir, 'references', 'global-instructions.md')).trimEnd()
  check(managedBlock(text) === text, 'invalid setup template')
  const names = new Set([setup])
  for (const [, name] of text.matchAll(/`([a-z0-9]+(?:-[a-z0-9]+)*)`/g)) names.add(name)
  for (const name of ['pragmatic-collaboration', 'how', 'why', 'stc']) {
    check(names.has(name), `missing default skill reference: ${name}`)
  }
  if (checkout) {
    for (const child of readdirSync(root, { withFileTypes: true })) {
      if (child.isDirectory() && !child.name.startsWith('.')) names.add(child.name)
    }
  }
  return { names, text }
}

// GitHub installs can record a Git tree ID. Other installs use the skills CLI
// folder digest over sorted relative paths, lengths and CRLF-normalized contents.
function gitObject(kind, bytes) {
  return createHash('sha1').update(`${kind} ${bytes.length}\0`).update(bytes).digest()
}

function folderHash(root, gitTree = false) {
  const files = []
  function collect(dir, prefix) {
    check(lstatSync(dir).isDirectory(), 'expected a directory, not a link')
    const entries = []
    for (const item of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, item.name)
      if (item.isDirectory()) {
        if (['.git', '__pycache__', '__pypackages__'].includes(item.name)) continue
        const id = collect(path, prefix + item.name + '/')
        if (gitTree) entries.push({ name: item.name + '/', mode: '40000', id })
      } else if (item.name !== 'metadata.json') {
        check(item.isFile(), 'unexpected link or special file')
        if (gitTree) {
          const mode = lstatSync(path).mode & 0o100 ? '100755' : '100644'
          entries.push({ name: item.name, mode, id: gitObject('blob', readFileSync(path)) })
        } else {
          files.push(Buffer.from(prefix + item.name))
        }
      }
    }
    if (gitTree) {
      entries.sort((a, b) => Buffer.compare(Buffer.from(a.name), Buffer.from(b.name)))
      const tree = entries.flatMap(({ name, mode, id }) => [
        Buffer.from(`${mode} ${name.replace(/\/$/, '')}\0`), id
      ])
      return gitObject('tree', Buffer.concat(tree))
    }
  }
  const tree = collect(root, '')
  if (gitTree) return tree.toString('hex')
  const hash = createHash('sha256')
  for (const path of files.sort(Buffer.compare)) {
    const data = readFileSync(join(root, path.toString()))
    const bytes = data.includes(0) ? data : Buffer.from(data.toString('latin1').replaceAll('\r\n', '\n'), 'latin1')
    hash.update(path).update('\0').update(String(bytes.length)).update('\0').update(bytes)
  }
  return hash.digest('hex')
}

function verifySkill(root, name, expected) {
  const dir = join(root, name)
  check(lstatSync(dir).isDirectory(), 'expected a copied skill directory')
  const entry = readText(join(dir, 'SKILL.md'))
  const header = /^---\n([\s\S]+?)\n---\n/.exec(entry)?.[1]
  check(header && /^name:\s*(\S+)$/m.exec(header)?.[1] === name && /^description:/m.test(header),
    'invalid SKILL.md name or description')
  check(/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(expected), 'no usable digest, provide --source CHECKOUT')
  check(folderHash(dir, expected.length === 40) === expected, 'content differs or supporting files are missing')
}

function instructionFile(agent, cursorFile) {
  if (agent === 'cursor') return cursorFile
  if (agent === 'claude-code') return join(process.env.CLAUDE_CONFIG_DIR || join(homedir(), '.claude'), 'CLAUDE.md')
  const base = process.env.CODEX_HOME || join(homedir(), '.codex')
  const override = join(base, 'AGENTS.override.md')
  if (lstatSync(override, { throwIfNoEntry: false }) && readText(override).trim()) return override
  return join(base, 'AGENTS.md')
}

function main() {
  const { values: args } = parseArgs({ options: {
    agent: { type: 'string', multiple: true },
    skill: { type: 'string', multiple: true },
    project: { type: 'string' },
    source: { type: 'string' },
    'files-only': { type: 'boolean' },
    'cursor-rules': { type: 'string' },
    help: { type: 'boolean', short: 'h' }
  } })
  if (args.help) return console.log(usage)
  const targets = new Set(args.agent ?? clients)
  check([...targets].every(a => clients.includes(a)), 'invalid client, see --help')
  const filesOnly = Boolean(args['files-only'] || args.project || args.skill)
  check(!args['cursor-rules'] || (!filesOnly && targets.has('cursor')), 'select a full Cursor check for --cursor-rules')
  const base = args.project ? resolve(args.project) : homedir()
  const source = args.source && resolve(args.source, 'skills')
  const lockPath = args.project ? join(base, 'skills-lock.json') : join(base, '.agents', '.skill-lock.json')
  let lock
  if (!source) {
    try {
      lock = JSON.parse(readText(lockPath)).skills
    } catch {
      throw new Error('Missing or unreadable installation lock. Provide --source CHECKOUT.')
    }
    check(lock && typeof lock === 'object', 'invalid installation lock')
  }
  const selected = args.skill && new Set(args.skill)
  if (selected) {
    check([...selected].every(n => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(n)), 'invalid skill name')
  }
  let failed = false
  let pending = false
  for (const agent of targets) {
    const claude = (!args.project && process.env.CLAUDE_CONFIG_DIR) || join(base, '.claude')
    const root = join(agent === 'claude-code' ? claude : join(base, '.agents'), 'skills')
    let stage = 'skill directory'
    try {
      check(lstatSync(root).isDirectory(), 'missing skill directory or unexpected link')
      stage = 'setup template'
      const { names, text } = selected ? { names: selected } : inventory(source || root, Boolean(source))
      stage = 'skills'
      let passed = 0
      const revisions = []
      for (const name of names) {
        try {
          const item = lock?.[name]
          const hash = source ? folderHash(join(source, name)) : item?.[args.project ? 'computedHash' : 'skillFolderHash']
          verifySkill(root, name, hash)
          if (item?.commit && /^[0-9a-f]{40}$/.test(item.commit)) revisions.push(item.commit)
          passed++
        } catch (err) {
          failed = true
          console.error(`FAIL ${agent} ${name}: ${reason(err)}`)
        }
      }
      const mixed = new Set(revisions).size > 1
      const revision = !mixed && revisions.length === names.size ? ' @ ' + revisions[0].slice(0, 12) : ''
      console.log(`${agent}: ${passed}/${names.size} skills match ${source ? 'checkout' : 'lock'}${revision}`)
      check(!mixed, 'mixed revisions in installation lock')
      if (filesOnly) continue
      stage = 'user instructions'
      const file = instructionFile(agent, args['cursor-rules'])
      if (!file) {
        pending = true
        console.log('MANUAL cursor: check User Rules or supply --cursor-rules TEXT_FILE')
        continue
      }
      const label = agent === 'cursor' ? 'provided User Rules text' : basename(file)
      stage += ' (' + label + ')'
      check(managedBlock(readText(file)) === text, 'managed block differs from setup template')
      console.log(`${agent}: ${label} managed block matches`)
    } catch (err) {
      failed = true
      console.error(`FAIL ${agent} ${stage}: ${reason(err)}`)
    }
  }
  if (filesOnly) console.log('User instructions skipped (files only).')
  console.log('Read-only file check. Client loading and behavior are unverified.')
  process.exitCode = failed ? 1 : pending ? 2 : 0
}

try {
  main()
} catch (err) {
  console.error('FAIL:', reason(err))
  process.exitCode = 1
}
