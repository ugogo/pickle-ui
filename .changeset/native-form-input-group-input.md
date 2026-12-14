---
'@pickle-ui/react-native': minor
---

**Breaking:** `Form.Input` in a `Form.InputGroup` becomes `Form.InputGroup.Input`. Left as is, it draws a second frame and the group doesn't show its state. `Form.InputGroup` also has the other `InputGroup` parts: `Addon`, `Button` and `Text`.
