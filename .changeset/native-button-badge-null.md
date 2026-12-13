---
'@pickle-ui/react-native': patch
---

**Breaking:** `Button` and `Badge` no longer accept `null` for `size` and `variant`. Leave the prop out, or pass `undefined`, to get the default.
