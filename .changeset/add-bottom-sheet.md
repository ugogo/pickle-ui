---
'@pickle-ui/react': minor
---

Add `BottomSheet`, a sheet that rises from the bottom edge with a grab bar and closes on a swipe down. It grows with its content up to the viewport less 3rem, scrolls in `BottomSheet.Panel`, and rises above the phone's keyboard and home indicator. `snapPoints`, listed from the lowest, rest it at heights in between, as on Base UI's `Drawer`: below the top one, a swipe in the Panel moves the sheet instead of scrolling. It opens from a Base UI `Drawer.createHandle()` handle, as `Drawer` does.
