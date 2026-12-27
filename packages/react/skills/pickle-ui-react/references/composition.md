# Composition

Every component follows these rules:

- **Parts** are reached through their component (`Popover.Title`), never
  imported under their own names. The root is the component itself
  (`<Popover>`).
- **`render`** swaps the element a part renders, as in Base UI:
  `<Button render={<a href="/docs" />}>Docs</Button>` or
  `<Popover.Trigger render={<Button variant="outline" />}>Edit</Popover.Trigger>`.
  Every `Trigger` takes a `Button` this way, `Tooltip.Trigger` included.
  `Text` and the layout primitives take `as` to change their tag.
- **State props** have Base UI's names: `open` / `defaultOpen` / `onOpenChange`,
  `value` / `defaultValue` / `onValueChange`, `checked` / `defaultChecked` /
  `onCheckedChange`, `disabled`.
- **Overlays** are one part. `Content` renders the portal, the backdrop or
  positioner, and the popup. It takes `side`, `align`, `sideOffset` and
  `alignOffset` on a popup, and `portalProps={{ container }}` to render
  elsewhere than `body`.
- **Icons** are plain SVG children. Any icon library works, and buttons and
  input addons size and space the SVG. A button holding only an icon needs an
  `icon` size and an `aria-label`.
  - In a `Badge`, icons go in `Badge.Icon`: `<Badge.Icon icon={IconCheck} />`.
    The part gives the icon its size and opacity, and hides it from screen
    readers. Change them with `size-*`, `text-*` and `opacity-*` in `className`.
  - A `Badge` leaves a plain SVG child as it is. Use one in a Server Component,
    where `icon` can't be passed, with its classes:
    `<IconCheck className="size-3 opacity-80" />`.
- **`Button`** is `type="button"` unless you pass `type="submit"`.
