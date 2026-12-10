---
'@pickle-ui/react': patch
---

`Button`, `Tabs`, `Group`, `Input`, `Textarea`, `Combobox` and `InputGroup` keep their phone text size at every width: 16px for fields and `md` buttons, 14px for `xs` buttons and 18px for `xl` ones. They no longer step down one size from `sm` (640px) up.
