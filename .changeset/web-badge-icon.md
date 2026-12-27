---
'@pickle-ui/react': minor
---

Add `Badge.Icon`, with the same API as `@pickle-ui/react-native`: `<Badge.Icon icon={IconCheck} />`. `Badge` takes the styles both packages share from `@pickle-ui/core`.

- **Breaking:** `Badge` no longer styles a plain SVG inside it. Replace `<IconCheck />` with `<Badge.Icon icon={IconCheck} />`. In a Server Component, where `icon` can't be passed, set the classes yourself: `size-3 opacity-80`.
- **Breaking:** `badgeVariants` is gone. Render the element through the component instead: `<Badge render={<a href="/inbox" />} variant="outline">`.
- **Breaking:** a `Badge` rendered as a link or a button no longer has a hover, a pointer cursor, a disabled look or a 44px touch area of its own. Use a `Button` for an action, or add the classes yourself.
