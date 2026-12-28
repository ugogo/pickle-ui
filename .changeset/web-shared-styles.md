---
'@pickle-ui/react': minor
---

The components that also exist on React Native take the styles both packages share from `@pickle-ui/core`. They look the same, except:

- Rows of `Menu`, `Select` and `Autocomplete` fill while pressed, on touch screens too.
- `Autocomplete.Empty` has 12px of side padding, so a long message no longer touches the edges.
- **Breaking:** rows of `Menu`, `Select` and `Autocomplete` set `text-popover-foreground` themselves, and the items of `RadioCards` and `CheckboxCards` set `text-foreground`. A text color set on the popup or the group no longer reaches them: set it on each item.
- **Breaking:** `RadioCards` and `CheckboxCards` are client components. A Server Component can no longer render their parts, such as `RadioCards.Item`.
- A plain size class on `Separator`, such as `h-0.5` or `w-24`, replaces its own size.
