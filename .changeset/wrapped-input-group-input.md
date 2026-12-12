---
'@pickle-ui/react-native': patch
---

An `InputGroup.Input` wrapped in another component keeps the group's disabled and invalid frame. The frame now hears its inputs through context instead of checking the group's direct children, and shows a state while any input in it has it.
