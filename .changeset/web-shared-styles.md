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
- **Breaking:** `InputGroup` no longer sizes an `<Input unstyled>` inside it: use `InputGroup.Input`. Beside a `sm` control, a padding class on `InputGroup.Addon` needs `!` to replace its own.
- **Breaking:** every inner part is styled through `classNames`. On `ScrollArea`, `contentClassName` and `viewportClassName` become `classNames={{ content, viewport }}`. On `Table`, `containerClassName` becomes `classNames={{ container }}`.
- `Checkbox` takes its corners from the radius scale, so they follow an app's `--radius`. They stay 4px by default.
- **Breaking:** `rounded-xs` joins the radius scale, at `--radius` minus 6px: 4px by default, where Tailwind's was 2px.
- Every disabled part fades to the same `--opacity-disabled`, 64%, which an app can change. Rows of `Menu`, `Select` and `Autocomplete`, `Slider` and `ColorPicker` faded to 50%.
- The text of a `lg` `Textarea` starts 2px further from the edge, level with an `Input`.
- `Popover.Title` no longer has a `data-variant` attribute: target its `data-slot`.
- A plain size class on `Separator`, such as `h-0.5` or `w-24`, replaces its own size.
