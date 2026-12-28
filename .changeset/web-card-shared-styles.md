---
'@pickle-ui/react': minor
---

`Card` takes the styles both packages share from `@pickle-ui/core`, and looks the same as on React Native.

- **Breaking:** `Card` spaces its parts with `gap-4` and `py-6`, not with a padding on each part. The gap between a header and a footer without content goes from 54px to 16px. Beside a `border-b` on `Card.Header` or a `border-t` on `Card.Footer`, add the padding yourself: `border-b pb-4`, `border-t pt-4`.
- **Breaking:** the `--card-inner`, `--card-top` and `--card-bottom` variables are gone.
- **Breaking:** put `Card.Action` directly in `Card.Header`, not in a component of your own. The title and description sit in an element of their own, beside it.
- `Card.Title` takes the line height of `Text`'s `h3`, 28px instead of 20px, and always the `card-foreground` color.
- `Card` no longer draws the 1px highlight inside its border.
