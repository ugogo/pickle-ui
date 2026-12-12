---
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

`BottomSheet` keeps 8px (16px from `sm`) off the screen's sides. `Tabs.Tab` shrinks while pressed like a button. A checkbox's fill fades and its check draws itself from the left, and a radio's dot scales and fades, on web and native. Values already set when a field mounts don't animate, and native follows the system's Reduce Motion setting like the web.
