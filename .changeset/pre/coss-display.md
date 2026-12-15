---
'@pickle-ui/react': minor
---

Align the display components with coss ui.

- **Breaking:** remove the `expired`, `failed`, `inProgress`, `inReview`, `pending` and `submitted` Badge variants. Use `secondary`, `error`, `info`, `warning`, `warning` and `info`.
- **Breaking:** remove `indicatorClassName` from `Progress.Indicator`. Use `className`.
- **Breaking:** `Table.Cell` and `Table.Head` keep their text on one line, and the table scrolls. Add `whitespace-normal` to a cell whose text should wrap.
- `Badge`, `Card`, `Card.Title` and `Card.Description` take `render`.
- A disabled `Button` passes `disabled` to the component it renders, such as `Dialog.Trigger`. A disabled `Button` rendered as a link is dimmed and leaves the tab order.
- A disabled tab is dimmed.
- `ScrollArea` keeps long text inside a vertical area, shows a focus ring on its viewport and puts its bar on the left in RTL.
- `Avatar.Fallback` takes the avatar's shape, and an `Avatar.Image` with `keepMounted` covers the fallback. `Avatar.Group` stacks its avatars with CSS, inside its own stacking context.
- `Alert.Action` sits below the text on phones.
- `Progress` with `value={null}` sweeps a short bar instead of filling the track.
- `Progress.Value` and `Table.Head` align to the start side in RTL.
