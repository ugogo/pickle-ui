---
'@pickle-ui/core': patch
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

A `Badge` longer than its container is cut with an ellipsis. On the web it overflowed, and on React Native it wrapped onto a second line, cut in half. On the web, its text now sits in a `data-slot="badge-text"` element.
