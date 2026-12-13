---
'@pickle-ui/react': patch
---

`ColorPicker` follows its props, and `readOnly` blocks every edit.

- **Breaking:** `value` and `format` are fully controlled. Without an `onValueChange` or `onFormatChange` that updates them, the picker keeps showing the prop.
- `readOnly` blocks the area, the sliders, the fields, the eye dropper and the format select. The popover still opens.
- A controlled hex `value` no longer resets the alpha on the next edit, and the hue of a grey can be typed in the HSB field.
- `onOpenChange` no longer fires when the `open` prop changes.
- `ColorPicker.Input` follows its own `disabled` and `readOnly`. With `withoutAlpha`, its hex field sits in an `InputGroup` like the other formats, so `className` goes to the group.
- The HSB text matches the HSB fields. It could differ by 1. `onValueChange` also fires when only that text changes, as with the hue of a grey.
