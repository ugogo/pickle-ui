---
'@pickle-ui/react': minor
---

The components that also exist on React Native take the styles both packages share from `@pickle-ui/core`. They look the same, except:

- Rows of `Menu`, `Select` and `Autocomplete`, and the items of `RadioCards` and `CheckboxCards`, fill while pressed, on touch screens too.
- A checked item that is invalid keeps its error border in light mode, in `RadioGroup`, `RadioCards` and `CheckboxCards`.
- `Autocomplete.Empty` has 12px of side padding, so a long message no longer touches the edges.
- **Breaking:** rows of `Menu`, `Select` and `Autocomplete` set `text-popover-foreground` themselves, and the items of `RadioCards` and `CheckboxCards` set `text-foreground`. A text color set on the popup or the group no longer reaches them: set it on each item. The titles of `Dialog`, `AlertDialog`, `Drawer`, `BottomSheet` and `Popover` set `text-popover-foreground` too.
- **Breaking:** `Dialog`, `Drawer`, `Menu`, `Select`, `RadioCards` and `CheckboxCards` are client components. A Server Component can no longer render their parts, such as `Dialog.Content`.
- **Breaking:** `RadioCards.Indicator` draws its dot as an element and takes no `children`, like `CheckboxCards.Indicator`.
- Right to left, the close button of `Drawer` and `BottomSheet` sits at the end of the header, on the left, as in `Dialog`.
- Beside an inline addon, the text of a `lg` `InputGroup.Input` starts 2px further from it. A height or padding class on `InputGroup.Input` now applies.
- **Breaking:** `InputGroup` no longer sizes an `<Input unstyled>` inside it: use `InputGroup.Input`.
- **Breaking:** `Input` and `InputGroup.Input` no longer take a number as `size`. Set the width in `className`, such as `w-20`.
- **Breaking:** `InputGroup.Addon` keeps one padding whatever is in it. Use `InputGroup.Button` for a button at an edge: a `Button` in an `Addon` no longer moves closer to it. For a badge or a `kbd`, set the padding in `className`, such as `pe-1.5`. A `border-t` or `border-b` on a block addon needs its own padding too, such as `pt-3`.
- **Breaking:** the parts of `InputGroup` show in the order they are written, whatever their `align`. Move a leading `InputGroup.Addon` before the input.
- **Breaking:** `InputGroup` draws no line between two inputs. Add `border-s` to the second.
- **Breaking:** `InputGroup.Button` takes `align` `inline-start` or `inline-end` only, and no longer renders an addon around it. Put a button above or below the input in an `InputGroup.Addon`.
- Beside a `sm` control, every addon sits 2px further from the edge, as in the other sizes.
- `Popover.Title` no longer has a `data-variant` attribute: target its `data-slot`.
- A plain size class on `Separator`, such as `h-0.5` or `w-24`, replaces its own size.
- **Breaking:** a vertical `Separator` always stretches. One with its own height, such as `h-4`, needs `self-center` too, as on React Native.
- A `Dialog` or `AlertDialog` taller than the window scrolls inside itself. Without a `Dialog.Panel`, it used to scroll as a whole, past the edges of the window.
- At a lower snap point, a `BottomSheet` without a footer keeps a focused field on screen. A short one with a footer keeps its height.
