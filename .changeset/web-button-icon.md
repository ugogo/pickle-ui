---
'@pickle-ui/react': minor
---

Add `Button.Icon`, `Menu.Icon` and `InputGroup.Icon`, with the same API as `@pickle-ui/react-native`: `<Button.Icon icon={IconPlus} />`. `Button` takes the styles both packages share from `@pickle-ui/core`.

- **Breaking:** `Button`, `Menu` rows, `InputGroup.Addon` and `InputGroup.Text` no longer style a plain SVG inside them. Replace `<IconPlus />` with the component's `Icon` part. In a Server Component, where `icon` can't be passed, and for a `Spinner` in an addon, set the classes yourself: `size-4 opacity-80`.
- **Breaking:** `buttonVariants` is gone. Render the element through the component instead: `<Button render={<a href="/docs" />} variant="outline">`.
- **Breaking:** `Button` no longer sets `data-icon-start` and `data-icon-end`, and keeps the same padding on both sides, with or without an icon. An icon next to a label sits 4px further from the edge, and the swatch of `ColorPicker.Trigger` 2px.
- `Button` no longer has a 1px inner highlight, and keeps its shadow when pressed. An `xs` button keeps its own radius inside an `InputGroup`.
- A pressed `link` `Button` fades.
- A `Button` pressed without a hover, by touch or keyboard, now fills like a hovered one.
- A `Button` icon sits 2px further from the label, on the button's own gap.
- The loading spinner of an `outline-destructive` `Button` takes the label's color, like the other variants'.
- An icon in an `InputGroup.Addon` sits 2px further from the edge and from the text. Beside a button, it is dimmed like the other addon icons.
- An icon in an `InputGroup.Button` takes the button's icon size: 14px at the default `icon-xs`, not 16px.
- `ColorPicker.EyeDropper` is square, like the other buttons that hold only an icon.
