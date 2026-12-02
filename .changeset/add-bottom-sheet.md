---
'@pickle-ui/react': minor
---

Add `BottomSheet`, a sheet that rises from the bottom edge with a grab bar and closes on a swipe down. It grows with its content up to the viewport less 3rem, scrolls in `BottomSheet.Panel`, and rises above the phone's keyboard and home indicator. `snapPoints` rest it at heights in between, as on Base UI's `Drawer`. It opens from a Base UI `Drawer.createHandle()` handle, as `Drawer` does.
