---
name: pickle-ui-react
description: Builds web interfaces with @pickle-ui/react, Pickle UI's React components on Base UI and Tailwind CSS v4. Covers setup, choosing and composing components, forms with React Hook Form, theming with tokens and createTheme, and styling through className, data-slot and variant attributes. Use whenever a project has @pickle-ui/react installed or the user mentions Pickle UI on the web.
---

# Build with @pickle-ui/react

## Read first

The docs for the installed version ship in the package:

- `node_modules/@pickle-ui/react/README.md` is the index: setup, every subpath with its parts, theming, and the `data-slot` and variant attributes. Read it first.
- `node_modules/@pickle-ui/react/src/components/<Name>.tsx` (`src/components/form/<Name>.tsx` for form controls) holds a component's parts, props and variant values.
- `<Name>.stories.tsx` next to it shows the component composed as intended. Copy its shape.
- Don't read the compiled JavaScript in `dist/*.js`. The sources above and the `.d.ts` types are the API.

If the package isn't installed yet, follow the README's "Use Pickle UI" section.

## Rules

- **Import from the subpath**: `import { Dialog } from '@pickle-ui/react/dialog'`. Exports are named, never default.
- **Reach parts through the component**: `<Dialog.Title>`, never `DialogTitle`. The root is `<Dialog>` itself; only `ScrollArea` has a `.Root`.
- **Swap the element with `render`**: `<Button render={<a href="/docs" />}>Docs</Button>`. There is no `asChild`. `Text`, `Flex`, `Grid`, `XStack` and `YStack` take `as` instead.
- **Overlays are one part**: each overlay's `Content` (`Dialog.Content`, `Popover.Content`, …) already renders the portal and the backdrop or positioner. Position `Popover`, `Menu`, `Tooltip`, `Select` and `Autocomplete` popups with `side`, `align`, `sideOffset` or `alignOffset` on `Content`, and render any overlay into your own container with `portalProps={{ container }}`. Put a long `Dialog` body in `Dialog.Panel`, which scrolls between header and footer.
- **Bottom sheets**: `BottomSheet` rises from the bottom edge and closes on a swipe down; `Drawer` slides in from the right, or from the left with `side="left"`. Swipes in `BottomSheet.Footer` never close it, nor do swipes in `BottomSheet.Panel` but with `snapPoints`, where a swipe the Panel can't scroll moves the sheet: put `data-base-ui-swipe-ignore` on other content of the sheet that holds a field. List `snapPoints` from the lowest to the highest; the Panel scrolls at the last one, and the Footer stays at the bottom of the screen at each.
- **State props follow Base UI**: `open` / `defaultOpen` / `onOpenChange`, `value` / `defaultValue` / `onValueChange`, `disabled`.
- **Text goes in `Text`** with a `variant` (`h1` … `h4`, `lead`, `body`, `small`, `code`), not raw `h1`–`h6`, `p` or `span`.
- **Forms**: pass `useForm()`'s return to `<Form form={form}>`, wrap each control in its own `Form.Field` with a `label` and `name`, and use the bound controls (`Form.Input`, `Form.Select`, …). Pass `items` to `Select` when its items sit in a component of your own. Checkboxes that share an array value go in `Form.CheckboxGroup`; an input with an addon is a `Form.InputGroup` with a `Form.InputGroup.Input`; several fields or rows of controls go in `Form.Fieldset` with a `legend`. Validate in the schema, without `required`, `type="email"` or other browser constraints: they turn the control red with no message.
- **Name every control**: an icon-only button needs an `aria-label`.
- **Style with tokens**: `bg-primary`, `text-muted-foreground`, `border-input`, never raw palette colors such as `bg-blue-500` on themed surfaces. `className` merges last and wins. Components listed in the README take `classNames` for inner slots. Global rules target `data-slot` and `data-variant` / `data-size` inside `@layer utilities`.
- **Dark mode** is the `dark` class on an ancestor. Pickle never reads `prefers-color-scheme` on its own.
- **Brand colors** come from `createTheme` in `@pickle-ui/react/theme`, not hand-written `--primary` values for both schemes.

## When you're done

1. Typecheck and run the project's tests.
2. Report each command you ran with its result, and anything the README or types got wrong or left out.

When a component does something its README entry or types say it won't, work around it, then offer once to report it on https://github.com/ugogo/pickle-ui/issues. Show the issue to the user and file it only after a yes.
