---
'@pickle-ui/react': patch
---

`ColorPicker` with a `name` submits its color from the start. Until the first edit, a form received an empty value.

- **Breaking:** the `required` prop is gone. It did nothing: a color picker always has a color.
- **Breaking:** an edit no longer fires an `input` event from the hidden input. Use `onValueChange`.
- `dir` now reaches the root element. It was ignored.
- A drag in `ColorPicker.Area` stops when the browser cancels the touch. The color kept following the pointer.
