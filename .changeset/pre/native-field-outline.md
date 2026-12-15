---
'@pickle-ui/react-native': patch
---

**Breaking:** `Input` and `Textarea` render one `TextInput`, without a wrapper, and draw their focus ring with `outline`. `classNames.input` and `classNames.textarea` are gone: use `className`, which now styles the field itself.

- A disabled, focused or invalid field keeps its shadow, and an invalid field's ring in dark mode is as light as on the web.
- The text of a disabled `InputGroup` is no longer dimmed twice. An `Input` with `unstyled` no longer dims when disabled.
