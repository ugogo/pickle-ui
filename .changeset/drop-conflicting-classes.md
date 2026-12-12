---
'@pickle-ui/react': patch
---

Remove classes that lost to another class on the same element. `InputGroup.Text` and `Select.Trigger` swap a `line-clamp-1` that `flex` overrode for the `overflow-hidden` it still applied. `RadioGroup.Item` writes its focus ring classes itself instead of `focus-ring`, whose transition its own replaced. Nothing changes on screen.
