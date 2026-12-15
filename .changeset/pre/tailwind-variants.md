---
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

Components build their classes with `tailwind-variants` instead of `class-variance-authority`. They look the same.

- **Breaking:** variant props no longer accept `null`. Leave the prop out, or pass `undefined`, to get the default.
- `buttonVariants`, `badgeVariants` and `textVariants` (web) take the same arguments. They now drop a class that a later one overrides, and their `className` wins without `cn`.
