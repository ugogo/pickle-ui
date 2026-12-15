---
'@pickle-ui/react': minor
---

Align the overlays with coss ui.

- **Breaking:** remove `Popover.Anchor` and `PopoverAnchorProps`, which did nothing. Pass `anchor` to `Popover.Content` instead.
- **Breaking:** `Menu.SubContent` opens on the `inline-end` side, so submenus open to the left in RTL. Pass `side="right"` for the old placement.
- `Popover.Title` and `Popover.Description` name and describe the popover. Add `Popover.Close`. Tall popover content scrolls, and `Popover.Content` takes `alignOffset`.
- Every overlay's `Content`, and Toast's provider, take `portalProps`. `Popover`, `Menu` and `Tooltip` `Content` take `anchor`.
- Add `Dialog.Panel`, which scrolls between the header and the footer. A long dialog title wraps before the close button. A dialog fades back while another one is open on top of it.
- `Drawer` takes `side="left"`.
- `BottomSheet.Footer` stays at the bottom of the screen at a lower snap point.
- Toasts sit above dialogs. Dialogs and toasts only fade when the system asks for reduced motion.
- Changing `AlertDialog`'s `disablePointerDismissal` while it is open keeps its content.
- Backdrops cover the screen in iOS 26 Safari once `body` is `relative`, as the README shows.
- Menu and Select items, shortcuts and submenu chevrons use logical sides, so they mirror in RTL.
