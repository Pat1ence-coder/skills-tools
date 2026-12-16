# Feature

1. Describe one concrete input and its expected observable result. Identify existing behavior that remains supported and the user's acceptance criterion.
2. Trace the closest existing path. Decide who owns the data and which boundary needs to change. For a config option, follow parsing, defaults, overrides and the consumer that actually applies it.
3. Implement one usable path end to end. Reuse existing validation and failure handling. Add only branches needed for real variants. Update affected contracts and maintained documentation.
4. Exercise the changed path and a relevant existing case. For a new switch, verify both what changes when enabled and what remains unchanged by default.

Report the visible behavior, any migration requirement and the scope of the evidence. Treat commit, deployment and publication as separate authorized actions.
