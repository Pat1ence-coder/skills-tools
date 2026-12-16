# Explain a system

Start with a behavior the reader needs to predict or change. State the version, configuration and boundary that select the path. For a proposed system, mark the path as proposed.

1. Trace one input from a public caller to a consumer-visible outcome. Keep the symbols a reader can search for. Name the contract at each important boundary.
2. Distinguish the component that chooses policy, the owner allowed to mutate state and the component that performs the work. Use an interface or a second caller to explain why responsibility belongs there. Separate import direction from runtime call order.
3. When control crosses processes or devices, state what is copied, what remains local and which event makes the result visible. Show what the consumer observes if one participant is late.
4. Give a short reading path for a newcomer. Pair each file or symbol with the question it answers. End with a likely change point and an existing test or observation that would reveal a broken invariant.

For design history, cite the evidence available at the time of the decision. Keep a present-day advantage separate from the author's documented reason. If a picture clarifies an ownership or timing question, use the [figure guide](../references/diagrams.md).
