---
'@pickle-ui/react': patch
---

The classes of Pickle's own stories and tests no longer end up in an app's CSS. They ship in `src`, which the stylesheet scans, and added about 7% to the example app's CSS.
