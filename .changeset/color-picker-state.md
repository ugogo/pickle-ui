---
'@pickle-ui/react': patch
---

`ColorPicker` follows a controlled `format` like it follows `value` and `open`, and `readOnly` now blocks edits from the area, the sliders, the inputs, the eye dropper and the format select while they stay focusable. A controlled hex `value` keeps the alpha and the hue the picker holds, `onOpenChange` no longer fires when the `open` prop itself changes, and `ColorPicker.Input` honours its own `disabled` and `readOnly`.
