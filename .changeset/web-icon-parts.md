---
'@pickle-ui/react': minor
---

Add `Button.Icon`, `Badge.Icon`, `Menu.Icon` and `InputGroup.Icon`, with the same API as `@pickle-ui/react-native`: `<Button.Icon icon={IconPlus} />`.

- **Breaking:** `Button`, `Badge`, `Menu` rows, `InputGroup.Addon`, `InputGroup.Text`, `buttonVariants` and `badgeVariants` no longer style a plain SVG inside them. Replace `<IconPlus />` with the component's `Icon` part. In a Server Component, where `icon` can't be passed, and for a `Spinner` in an addon, set the classes yourself: `size-4 opacity-80`, with `-mx-0.5` in an addon.
- An icon beside a button in an `InputGroup.Addon` is dimmed like the other addon icons.
