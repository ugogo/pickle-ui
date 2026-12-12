---
'@pickle-ui/tokens': minor
---

Add `@pickle-ui/tokens/variant-spec`: the type scale names and the variant, size and tone names of `Badge`, `Button` and `Text` with their defaults. `@pickle-ui/react` and `@pickle-ui/react-native` type their styles against it, so a name one platform lacks fails the typecheck. Nothing changes for apps.
