---
'@pickle-ui/react': patch
---

`Select.Trigger` and `Combobox.Chips` draw the same frame as `Input`. The trigger takes the 3px focus ring, the softer invalid border, the 64% disabled opacity, the dark background and the shadow of the other fields; the chips gain the inset highlight. `Input`, `Textarea` and `InputGroup` look the same.
