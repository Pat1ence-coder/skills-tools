# Paper to code

Pin the paper version, equation or algorithm step and the implementation revision and effective configuration. Use the supplied text or an accessible primary source. If a source is missing, bound any claim about fidelity.

1. Translate each consequential symbol into a role, shape, unit, distribution and gradient dependency. Identify what is held constant.
2. Follow the active path from input construction to the loss and update. Match symbols to concrete tensors, transformations, reductions and stop-gradient boundaries. Include preprocessing or postprocessing when it changes the quantity.
3. Classify differences. A rearrangement may be algebraically equivalent under stated conditions. Sampling, weighting, clipping or detaching can change the estimator. An unspecified choice stays unspecified.
4. Choose a small input on which competing interpretations disagree. Compare the affected intermediate values as well as the result.

Report the source location, corresponding code location, relevant condition and practical impact. Distinguish reproducing an equation from reproducing a reported empirical result.
