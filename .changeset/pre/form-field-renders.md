---
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

A `Form.Field` and its control now re-render only when their own error changes, not each time another field validates.
