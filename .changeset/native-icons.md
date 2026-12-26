---
'@pickle-ui/react-native': patch
---

Dim icons in `Button`, `Badge` and `InputGroup.Addon` to 80%, and trim 2px on each side of them in `Button` and `InputGroup.Addon`, like the web. An element without children counts as an icon: wrap it in a `View` to leave it as it is.
