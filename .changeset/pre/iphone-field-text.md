---
'@pickle-ui/react': patch
---

Fields use 16px text on iPhones, so iOS Safari no longer zooms into them on focus. The `--text-field` token holds the size. You can drop `maximum-scale=1` from your viewport meta tag
