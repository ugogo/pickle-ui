---
'@pickle-ui/react-native': patch
---

`Popover.Title` and `BottomSheet.Title` have the `heading` role, as `Dialog.Title` does: tests find them with `getByRole('heading')`.
