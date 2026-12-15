---
'@pickle-ui/react': patch
---

**Breaking:** `classNames` is gone from `Button`, `Checkbox`, `RadioGroup.Item`, `Select.Item`, `Select.Trigger` and `Switch`, with the `SlotClassNames` type. `Slider` keeps it. Target the part's `data-slot` from `className` instead:

- `classNames={{ thumb: 'bg-info' }}` on a `Switch` becomes `className="*:data-[slot=switch-thumb]:bg-info"`.
- The other slots are `button-loading-indicator`, `checkbox-indicator`, `radio-indicator`, `select-item-indicator` and `select-trigger-icon`.
- `classNames.label` becomes a class on an element around the control, such as `**:data-[slot=switch-label]:gap-4`.
