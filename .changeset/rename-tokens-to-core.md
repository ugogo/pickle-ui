---
'@pickle-ui/core': minor
---

- **Breaking:** `@pickle-ui/tokens` is now `@pickle-ui/core`, and only `@pickle-ui/react` and `@pickle-ui/react-native` should import it. Apps that import one of those two have nothing to change. If your app imports `@pickle-ui/tokens` directly:
  - On the web, install `@pickle-ui/react` and import `@pickle-ui/react/theme.css` instead of `@pickle-ui/tokens/theme.css`, and `createTheme` and `themeToCss` from `@pickle-ui/react/theme`.
  - On React Native, install `@pickle-ui/react-native` and import `@pickle-ui/react-native/styles.css` instead of `@pickle-ui/tokens/native.css`, and `createTheme` from `@pickle-ui/react-native/theme`.
