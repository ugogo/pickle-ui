---
name: pickle-ui-react
description: Builds web interfaces with @pickle-ui/react, Pickle UI's React components on Base UI and Tailwind CSS v4. Covers setup, choosing and composing components, forms with React Hook Form, toasts, theming with tokens and createTheme, and styling through className, data-slot and variant attributes. Use whenever a project has @pickle-ui/react installed or the user mentions Pickle UI on the web.
---

# Build with @pickle-ui/react

The package documents its installed version. Paths below start at `node_modules/@pickle-ui/react`.

## Steps

1. **Check the setup.** The app's stylesheet imports `@pickle-ui/react/styles.css` after `tailwindcss`, and one `Toast.Provider` wraps the app if it shows toasts. If either is missing, apply all of `README.md` § Install.
2. **Pick the components** with [Choose a component](#choose-a-component).
3. **Look each one up** in the table of `skills/pickle-ui-react/references/components.md`: its subpath, parts, variants and sizes. Then read the reference your task needs, beside it:
   - `composition.md` always: the rules every component follows.
   - `forms.md` for any form.
   - `theming.md` for dark mode, tokens, brand colors, `data-slot` and the variant attributes.
4. **Read each component's examples**: `src/components/<name>.stories.tsx`, named like the component's subpath (`form/<name>` for a form control, `layout/<name>` for `Flex`, `Grid` and the stacks). Start at `export const Default`: every story from there to `Review` is a composition to copy, and the code above it serves `Review`. `src/recipes/recipes.stories.tsx` holds compositions of several components: a form in a dialog, a confirmation that waits for a request, an overlay opened from a menu item. Stories import from `./<name>`: in an app, import from the subpath.
5. **Read the source for a prop the stories don't show**: `<name>.tsx` beside the stories. The `tv` block at the top holds the variant values, with those shared with React Native in `src/styles/<name>.ts` of `@pickle-ui/core` (`layout.ts` for `Flex`, `Grid` and the stacks). Each `<Name><Part>Props` type holds a part's own props, and the comments above the parts hold their constraints. A part typed `React.ComponentProps<typeof …Primitive.X>` takes the props of that Base UI part, documented at `https://base-ui.com/react/components/<name>`.
6. **Write the UI** by the [rules](#rules).
7. **Typecheck and run the project's tests.** You are done when both pass and every rule holds for the code you wrote.

`Review`, the last story of most files, is the library's review page. It draws with `helpers/story`, which the package doesn't export: leave it.

## Choose a component

| Need                                                | Use                                                  |
| --------------------------------------------------- | ---------------------------------------------------- |
| A confirmation before an action                     | `AlertDialog`                                        |
| A modal with content or a form                      | `Dialog`, or `BottomSheet` on a phone-sized layout   |
| A panel from the side of the screen                 | `Drawer`                                             |
| Content anchored to a button                        | `Popover`                                            |
| A list of actions                                   | `Menu`                                               |
| A hint on hover or focus                            | `Tooltip`                                            |
| Feedback after an action                            | `Toast`                                              |
| A notice inside the page                            | `Alert`                                              |
| One value from a fixed list                         | `Select`, or `RadioGroup` to show every option       |
| One value from a few options drawn as cards         | `RadioCards`                                         |
| Free text with suggestions                          | `Autocomplete`                                       |
| Several values from a list                          | `CheckboxGroup`                                      |
| Several values from a few options drawn as cards    | `CheckboxCards`                                      |
| A boolean                                           | `Switch` or `Checkbox`, each with its `label` prop   |
| A button that stays pressed, such as mute           | `Toggle`                                             |
| Tools or modes, exactly one on                      | `Toggle.Group` with `required`, holding `Toggle`s    |
| An input with a prefix, a suffix or a button inside | `InputGroup`                                         |
| Buttons or inputs attached side by side             | `Group`                                              |
| A row or a column                                   | `XStack` or `YStack`; `Flex` and `Grid` for the rest |
| A status or a count                                 | `Badge`                                              |
| Waiting                                             | `Button` with `loading`, `Spinner`, or `Progress`    |
| Any text                                            | `Text` with a `variant`                              |

The table covers the choices that are easy to get wrong. `references/components.md` lists every component; a need none of them covers is built from `Text`, the layout components and token classes.

## Rules

### Composition

- **Import from the subpath**: `import { Dialog } from '@pickle-ui/react/dialog'`. Exports are named.
- **Reach parts through the component**: `<Dialog.Title>`. The root is `<Dialog>` itself; only `ScrollArea` has a `.Root`.
- **Swap the element with `render`**: `<Button render={<a href="/docs" />}>Docs</Button>`, and `<Dialog.Trigger render={<Button />}>` for a trigger that is a button. `Text`, `Flex`, `Grid`, `XStack` and `YStack` take `as` instead.
- **State props follow Base UI**: `open` / `defaultOpen` / `onOpenChange`, `value` / `defaultValue` / `onValueChange`, `checked` / `defaultChecked` / `onCheckedChange`, `disabled`.
- **Text goes in `Text`** with a `variant` (`h1` … `h4`, `lead`, `body`, `small`, `code`), in place of raw `h1`–`h6`, `p` or `span`.
- **Name every control**: a button holding only an icon takes an `icon` size and an `aria-label`.

### Overlays

- **`Content` is the whole overlay**: it renders the portal, the backdrop or positioner, and the popup. Write `<Dialog.Content>` and nothing around it.
- **Position a popup on `Content`** with `side`, `align`, `sideOffset` or `alignOffset` (`Popover`, `Menu`, `Tooltip`, `Select`, `Autocomplete`). `Drawer` takes `side` on the root. Render any overlay into your own container with `portalProps={{ container }}`.
- **A long body goes in `Panel`** (`Dialog`, `Drawer`, `BottomSheet`), which scrolls between the header and the footer. A `BottomSheet` scrolls nowhere else.
- **`Toast` renders nothing in place**: mount one `Toast.Provider` near the root, then call `Toast.useToast().add({ title, description, type })`.
- **`BottomSheet` closes on a swipe down.** A swipe in its `Footer` never closes it. Before you set `snapPoints`, read the `SnapPoints` story in `src/components/bottom-sheet.stories.tsx`: list them from the lowest to the highest, and put `data-base-ui-swipe-ignore` on content outside the `Panel` that holds a field.

### Forms

- **Bind with `Form`**: pass `useForm()`'s return to `<Form form={form} onSubmit={…}>`, wrap each control in its own `Form.Field` with a `label` and a `name`, and use the bound controls (`Form.Input`, `Form.Select`, …).
- **Validate in the schema.** Use `inputMode="email"` for the email keyboard: `required`, `type="email"` and the other browser constraints turn the control red with no message.
- **Group with `Form.Fieldset`** and a `legend`: several fields, a row of checkboxes, or a `Form.InputGroup` with several inputs.
- **Pass `items` to `Select`** when its items sit in a component of your own.

### Styling

- **Style with tokens**: `bg-primary`, `text-muted-foreground`, `border-input`. A raw palette color such as `bg-blue-500` ignores the theme and dark mode.
- **`className` merges last and wins.** Reach an inner part through its `data-slot`: `className="*:data-[slot=switch-thumb]:bg-info"`. `Slider`, `ScrollArea` and `Table` take `classNames` for theirs.
- **Global rules** target `data-slot`, `data-variant` and `data-size` inside `@layer utilities`.
- **Dark mode** is the `dark` class on `<html>`, so the overlays in `body` follow. Pickle never reads `prefers-color-scheme` on its own.
- **Brand colors** come from `createTheme` in `@pickle-ui/react/theme`, which derives both schemes from one color.

## Report

Report each command you ran with its result, and anything the references or the types got wrong or left out.

When a component does something its reference entry or types say it won't, work around it, then offer once to report it on https://github.com/ugogo/pickle-ui/issues. Show the issue to the user and file it only after a yes.
