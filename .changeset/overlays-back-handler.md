---
'@pickle-ui/react-native': patch
---

Android's back button calls the current `onOpenChange` of a `Dialog`, `AlertDialog`, `Popover` or `Menu`, not the one it opened with.
