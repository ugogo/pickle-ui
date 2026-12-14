---
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

The README and the agent skill are reorganized around what a new user, or their agent, needs first.

- `@pickle-ui/react`'s README has a section per topic, and its components table lists each component's parts, variants and sizes.
- It gains recipes for a toast and for a form in a dialog, the Zod setup, and the empty value of a `Select`.
- Every component's stories, which ship in `src`, now start with usage examples to copy. The grid of variants is the last story, `All`.
- Each skill is a list of steps, with a table to choose a component on the web, and sends agents to those usage stories.
- The README gains a recipe for a drawer opened from a menu item, with labelled fields and a pending save.
