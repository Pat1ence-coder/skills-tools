# Impact analysis

Follow one changed contract from producer to consumers. Look beyond symbol references to configuration defaults, serialized values, generated files, asynchronous order, external clients and existing stored data.

Find the assumption that would make the change safe. For example, dropping a field is safe for a particular reader only if it tolerates the field's absence. Inspect the actual reader version or exercise it on a representative payload. Check old-reader/new-writer and new-reader/old-writer combinations only when the deployment supports them.

Prioritize reachable failures by consequence. Name who is affected, what input triggers the problem and what evidence supports or rules it out. Separate an untested compatibility concern from a confirmed break.

For migrations, identify the point at which recovery becomes harder, the available rollback path and any authorization needed before crossing that point. Do not apply a migration to prove it can run.
