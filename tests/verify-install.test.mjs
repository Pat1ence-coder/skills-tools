import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const repo = fileURLToPath(new URL('../', import.meta.url))
const verifier = join(repo, 'skills/setup-skills-tools/scripts/verify-install.mjs')
const block = readFileSync(join(repo, 'skills/setup-skills-tools/references/global-instructions.md'), 'utf8')
const checkout = ['--source', repo]
const codex = ['--agent', 'codex']

function fixture(t) {
  const home = mkdtempSync(join(tmpdir(), 'skills-tools-check-'))
  t.after(() => rmSync(home, { recursive: true, force: true }))
  const env = {
    ...process.env, HOME: home, USERPROFILE: home,
    CODEX_HOME: join(home, 'codex-custom'), CLAUDE_CONFIG_DIR: join(home, 'claude-custom')
  }
  const root = join(home, '.agents/skills')
  const claude = env.CLAUDE_CONFIG_DIR
  const instructions = join(env.CODEX_HOME, 'AGENTS.md')
  mkdirSync(env.CODEX_HOME)
  cpSync(join(repo, 'skills'), root, { recursive: true })
  const run = (code, ...args) => {
    const result = spawnSync(process.execPath, [verifier, ...args], { env, cwd: home, encoding: 'utf8' })
    assert.ifError(result.error)
    const output = result.stdout + result.stderr
    assert.equal(result.status, code, output)
    assert.ok(!output.includes(home), 'diagnostics leaked an absolute path')
    return output
  }
  return { home, root, instructions, claude, run }
}

test('independent client copies and managed blocks, including BOM, CRLF and personal content', t => {
  const { home, root, instructions, claude, run } = fixture(t)
  cpSync(root, join(claude, 'skills'), { recursive: true })
  const original = '\uFEFFpersonal\r\n' + block.replaceAll('\n', '\r\n') + 'keep this\r\n'
  writeFileSync(instructions, original)
  writeFileSync(join(claude, 'CLAUDE.md'), block)
  assert.match(run(2, ...checkout), /MANUAL cursor/)
  const rules = join(home, 'cursor.txt')
  writeFileSync(rules, block)
  run(0, ...checkout, '--cursor-rules', rules)
  assert.equal(readFileSync(instructions, 'utf8'), original)
  writeFileSync(rules, block + block)
  assert.match(run(1, ...checkout, '--cursor-rules', rules), /FAIL cursor user instructions/)
  rmSync(join(claude, 'skills/stc/SKILL.md'))
  assert.match(run(1, ...checkout), /FAIL claude-code stc/)
  run(0, ...checkout, ...codex)
})

test('files-only passes before setup, then missing, stale and broken blocks fail', t => {
  const { instructions, run } = fixture(t)
  run(0, ...checkout, ...codex, '--files-only')
  assert.match(run(1, ...checkout, ...codex), /AGENTS\.md\): missing/)
  for (const text of [block + block, block.replace('skills-tools:end', 'broken'), block.replace('stc', 'private-value')]) {
    writeFileSync(instructions, text)
    assert.doesNotMatch(run(1, ...checkout, ...codex), /private-value/)
    assert.equal(readFileSync(instructions, 'utf8'), text)
  }
})

test('nonempty Codex override takes precedence', t => {
  const { home, instructions, run } = fixture(t)
  writeFileSync(instructions, block)
  const override = join(home, 'codex-custom/AGENTS.override.md')
  writeFileSync(override, ' \n')
  run(0, ...checkout, ...codex)
  writeFileSync(override, 'other instructions')
  assert.match(run(1, ...checkout, ...codex), /managed block/)
})

test('a full installation requires how and why in both the template and the skill inventory', t => {
  const { home, root, run } = fixture(t)
  const source = join(home, 'source')
  cpSync(join(repo, 'skills'), join(source, 'skills'), { recursive: true })
  const template = join(source, 'skills/setup-skills-tools/references/global-instructions.md')
  for (const name of ['how', 'why']) {
    writeFileSync(template, block.replace('`' + name + '`', name))
    const output = run(1, '--source', source, ...codex, '--files-only')
    assert.match(output, new RegExp('missing default skill reference: ' + name))
    rmSync(join(root, name, 'SKILL.md'))
    assert.match(run(1, ...checkout, ...codex, '--files-only'), new RegExp('FAIL codex ' + name))
  }
})

test('no installation, missing references and linked skill directories fail', t => {
  const { home, root, run } = fixture(t)
  const args = [...checkout, ...codex, '--files-only']
  rmSync(join(root, 'stc/rules/for-chat.md'))
  assert.match(run(1, ...args), /FAIL codex stc/)
  rmSync(join(root, 'stc'), { recursive: true })
  symlinkSync(join(repo, 'skills/stc'), join(root, 'stc'), 'junction')
  assert.match(run(1, ...args), /FAIL codex stc/)
  assert.match(run(1, ...args, '--project', join(home, 'empty')), /skill directory/)
})

test('lock-based checks work without a checkout and catch edits to installed files', t => {
  const { home, root, run } = fixture(t)
  const text = '---\nname: stc\ndescription: Sample\n---\n\n# Example\n'
  const entry = join(root, 'stc/SKILL.md')
  rmSync(join(root, 'stc'), { recursive: true })
  mkdirSync(join(root, 'stc'))
  writeFileSync(entry, text)
  const args = [...codex, '--skill', 'stc']
  assert.match(run(1, ...args), /installation lock/)
  // Reference folder digest and Git tree ID for the one-file fixture above.
  const sha256 = '091f1e4a91f88b3cb1f411c0501611fb9e308ba11bbd703db5fcfc632f445ae2'
  const tree = 'b369daa3eff5a53ef23ab183ed22004f233a1ddc'
  writeFileSync(join(home, '.agents/.skill-lock.json'), JSON.stringify({ skills: { stc: { skillFolderHash: tree } } }))
  writeFileSync(join(home, 'skills-lock.json'), JSON.stringify({ skills: { stc: { computedHash: sha256 } } }))
  run(0, ...args)
  run(0, ...args, '--project', home)
  writeFileSync(entry, text + 'changed')
  run(1, ...args)
  run(1, ...args, '--project', home)
})
