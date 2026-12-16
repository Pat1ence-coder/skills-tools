# README and reference material

## README

Give the reader the project's purpose, the conditions for using it and the shortest supported path to a recognizable result. Use the actual package name, entry point and working directory. Call out a required device, service or permission before the first command that needs it.

Check the example from a new user's perspective. Does the preceding step create every required input? Can the reader distinguish installation, configuration and a successful run? Link to the relevant guide or troubleshooting section at the point of failure. Avoid copying a full option list into the introduction.

## API, configuration or CLI reference

Mirror the public interface and ordering that readers search. Check the declaration, parser and consumer. If a generated reference is authoritative, edit the maintained source within scope. Flag any discrepancy between declared and effective behavior.

For each consequential setting, state its type, unit, allowed range, behavior when omitted, interactions and override order. Distinguish unset, zero and disabled when the implementation does. For a call, describe inputs, return value, side effects, errors and when the result becomes usable. Include a minimal valid example and one boundary case when it prevents misuse.
