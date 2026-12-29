---
'@pickle-ui/react': minor
---

**Breaking:** `ColorPicker` reports the alpha of a translucent color in the `hex` format too: `onValueChange` gets `#3b82f680`, not `#3b82f6`. The hex field keeps the alpha typed or pasted in it. For an opaque color only, leave `ColorPicker.AlphaSlider` out and set `withoutAlpha` on `ColorPicker.Input`.
