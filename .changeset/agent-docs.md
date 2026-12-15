---
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

The README and the agent skill are reorganized around what a new user, or their agent, needs first.

- A components table lists each component's parts, variants and sizes.
- The forms guide gains the Zod setup and the empty value of a `Select`.
- Every component's stories, which ship in `src`, now start with usage examples to copy. The grid of variants is the last story, `Review`.
- Each skill is a list of steps, with a table to choose a component on the web, and sends agents to those usage stories.
