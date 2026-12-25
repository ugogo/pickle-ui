---
'@pickle-ui/react': minor
---

Fix the form inputs. What changes for an app:

- `InputGroup.Button` puts its `className` on the button, not on the addon around it.
- `ColorPicker` with a `name` submits an 8-digit hex when the color is not opaque: `#ff000080`.
- `ColorPicker.Input` puts its `id`, `aria-label` and `aria-labelledby` on the group of fields, no longer on every field. The hex field still gets them when it is alone.
- `ColorPicker.HueSlider` and `AlphaSlider` follow their own `disabled` and call `onValueChange`. Their types drop the props they ignored: `defaultValue`, `indicator`, `max`, `min`, `step`, `trackStyle` and `value`.
- `ColorPicker.HueSlider` and `AlphaSlider` draw their track from the right in right-to-left layouts, as their thumb moves.
- `ColorPicker` keeps the hue of a grey, and the saturation of white and black, in its HSL fields. The `hsl()` text of a grey holds that hue.
- `ColorPicker.EyeDropper` has a default name, runs your `onClick`, follows `variant`, hydrates without a mismatch and stays quiet when the user cancels.
- `ColorPicker.Swatch` keeps your `style`, and an inline `ColorPicker.Content` no longer writes popover props to the DOM.
- `Select.Item` puts an icon on the same row as its label, in the list and in the trigger.
- `Select`'s parts and a `Slider` with an `aria-label` render from Server Components.
- `Slider.Marks` takes the props of a `div` and handles a fractional `step`: no `0.30000000000000004`, no missing last tick.
- `InputGroup.Addon` runs your `onMouseDown` along with its own, and follows a `sm` control wherever it sits in the group.
- `Autocomplete`, `Input`, `Select` and `Slider` parts apply a `className` function.
- New slots: `color-picker`, `color-picker-input` (was `input-group`), `input-group-text` and `slider-marks`.
