---
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

Text keeps its phone size at every width and on both platforms. In `@pickle-ui/react`, `Button`, `Tabs`, `Group`, `Input`, `Textarea`, `Combobox` and `InputGroup` no longer step down one size from `sm` (640px) up. In `@pickle-ui/react-native`, `Button`, `Input`, `Textarea` and `InputGroup` take the same sizes: 16px for fields and buttons (was 14px), 14px for `xs` buttons (was 12px) and 18px for `xl` ones (was 16px).
