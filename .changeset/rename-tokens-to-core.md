---
'@pickle-ui/core': minor
---

- **Breaking:** `@pickle-ui/tokens` is now `@pickle-ui/core`, since it holds more than tokens. If your app imports it directly, change the name; the paths stay the same: `@pickle-ui/core/theme.css`. Apps that only import `@pickle-ui/react` or `@pickle-ui/react-native` have nothing to change.
