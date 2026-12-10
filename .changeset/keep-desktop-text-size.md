---
'@pickle-ui/react': patch
---

`Button`, `Tabs`, `Group`, `Input`, `Textarea`, `Combobox` and `InputGroup` keep their desktop text size at every width: 14px for fields and buttons, 12px for `xs` buttons and 16px for `xl` ones. Below 640px they no longer step up one size. iOS Safari zooms into a focused field below 16px: add `maximum-scale=1` to the viewport meta tag to avoid it (see the README).
