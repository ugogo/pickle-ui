---
'@pickle-ui/react-native': patch
---

An `InputGroup.Input` or `Form.Input` wrapped in another component now gives its group the disabled and invalid frame. The group's focus ring also shows while a button in it has focus, as with a hardware keyboard. `Form.InputGroup` takes its invalid frame only from its inputs: a plain `InputGroup.Input` in it needs its own `invalid`, where the field's error used to mark the frame.
