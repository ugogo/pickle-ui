---
'@pickle-ui/react': minor
---

`Button` and `Badge` take the styles they share with `@pickle-ui/react-native` from `@pickle-ui/core`.

- **Breaking:** `buttonVariants` and `badgeVariants` are plain functions, so `tv({ extend: buttonVariants })` no longer works. Call them for their classes instead: `buttonVariants({ variant: 'outline', className })`.
- A `Button` pressed without a hover, by touch or keyboard, now fills like a hovered one.
