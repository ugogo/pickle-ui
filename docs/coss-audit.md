# coss ui audit of `@pickle-ui/react`

Plan for the PRs that bring the web components back in line with [coss ui](https://coss.com/ui). The last PR deletes this file.

Compared on 2026-12-14 with the coss docs, sources and examples, the coss skill and Base UI 1.9.0. React Native was not audited.

- coss docs: `https://coss.com/ui/docs/components/<name>.md`
- coss sources and examples: `https://coss.com/ui/r/<name>.json`, `https://coss.com/ui/r/p-<name>-<n>.json`

## Rules for every PR

1. Start from `main` once the previous PR is merged.
2. Reproduce an item marked _read_ before fixing it. If it doesn't reproduce, leave the code alone and say so in the PR.
3. Give each behavior fix a test that fails without it.
4. Update the stories, the README, `packages/react/skills/pickle-ui-react/SKILL.md` and `examples/` the change touches.
5. Add a changeset, with breaking changes marked **Breaking:**. Remove obsolete API outright: the packages are in beta.
6. Add no `useMemo` or `useCallback`.

_run_ means reproduced in a test copy or a browser; _read_ means read in the sources only. File paths are relative to `packages/react/src/components`.

## Decisions

- coss's behavior and structure are the default. A deviation has its reason in a comment next to the code.
- The scope is the components we have. No new public component except `CheckboxGroup`.
- `Combobox` waits for more use cases and a better design.
- Fields require React Hook Form: no standalone `Field`.
- RTL is supported where the fix is small. Drawer stays on the right by default.
- React Native gets only the Badge variants and the field description.

Deviations to keep:

- `AlertDialog` closes on a backdrop click (884f587).
- Autocomplete highlights the first match, and opens on a click or Tab (c05bc0d, 480a0ac).
- `Form` keeps `space-y-6`: most forms want it, and `className` replaces it.
- `Form.Field` generates its control's id (09b26e7), and the label wraps the toggle (6e5c4e0).
- Dragging BottomSheet's panel raises the sheet (c5ce755).
- No Tabs indicator (a4d48cf), one `Input` element (8c70831), one text size at every width (dbc1b02).

## PR 2: forms

In `form/`.

Fix:

- **Lost text** (_run_): two `Form.Input` in `Form.GroupField.Item`s render the group's `name`, because Base UI's `FieldControl` uses `fieldName ?? nameProp` and `register` reads `event.target.name`. `Form.Input` must keep its own name.
- **Textarea** (_run_): `Textarea.tsx` renders a bare `<textarea>`, so it gets no `aria-describedby` and ignores a disabled field. Render it through Base UI's `Field.Control`, as coss does.
- **Invalid state** (_run_): `FormField.tsx` never passes `invalid` to `Field.Root`. Radios never look invalid, and the `error` prop doesn't mark the control. For a group, use "has a message": React Hook Form nests the rows' errors under the group's name.
- **Toggle names** (_run_): in a labelled `Form.Field`, `Checkbox` and `Switch` are announced with the field's label only. Set `aria-labelledby` to their own label, as `RadioGroup.Item` does.
- **Radios** (_run_): in a field, they share one hidden `id`, and one named with `<label htmlFor>` stops working. coss gives each option a `Field.Item`.
- **Control id** (_run_): `Form.Field` replaces an `id` set on the control. Let the control's own win, for the label too.
- **Disabled** (_run_): `useForm({ disabled: true })` skips Checkbox, Switch, RadioGroup, Select and Autocomplete, and a disabled `Form.GroupField` skips nested `Form.Field`s.

Change:

- Keep the description visible when a field shows an error, on web and React Native.
- Add `CheckboxGroup` and `Form.CheckboxGroup` on Base UI's `CheckboxGroup`: the value is an array, with an optional select-all parent. The README and the GroupField story bind plain checkboxes to `name="list"`, which stays `[]` (_run_): use the new group there.
- Make `Switch`'s `label` optional, for a table row named with `aria-label`.
- Mirror the Switch thumb in RTL (_read_).

Document: `type="email"` and `required` run the browser's own checks and turn the input red with no message (_run_).

## PR 3: text fields

In `form/`.

- **Select types** (_run_): `onValueChange` receives `unknown`, and `<Select<Role>>` is rejected. Make the root generic, and check `Form.Select`.
- **Select layout**: `Select.Trigger` fills its container by default, and a long value ends with an ellipsis instead of being cut mid-letter (_run_).
- **Select arrows** (_run_): they never show in the default position, because Base UI measures the list and our popup scrolls. Scroll the list, as coss does.
- **Select items** (_run_): an item inside an app component isn't found, so the trigger shows the raw value. Document `items` and add stories for it and for `multiple`.
- **Select offset** (_run_): `Content` rejects `alignOffset`, which `AGENTS.md` promises.
- **InputGroup** (_run_): `align="block-start"` and `"block-end"` put the addon beside the input. Stack them as coss and our React Native version do.
- **InputGroup focus** (_run_): a press in a menu or popover opened from an addon focuses the input. coss returns early unless `event.currentTarget.contains(target)`.
- **InputGroup size** (_run_): `size` on `InputGroup.Input` doesn't change the group's height.
- **`InputGroup.Textarea`**: add it, for a message box with buttons below the text. The `field-*` variants in `base.css` only look for `input`.
- **ColorPicker** (_run_): replace `NumberInput` with Base UI's NumberField, kept private: a channel can't be cleared today. Let the hex field be typed in, give `Area` keyboard access, and give `HueSlider`, `AlphaSlider` and `FormatSelect` default names a prop can replace.
- **Input** (_run_): the text of `type="file"` sits at the top of the box.
- **Textarea** (_run_): its JSDoc says `rows` sets the minimum height, which `field-sizing: content` ignores. Make it true or fix the comment.
- **Slider** (_read_): it builds a function from `aria-label` without `'use client'`, which a Server Component can't pass on.
- **Touch** (_read_): give Select's trigger and Autocomplete's clear button a 44px touch area.
- Put the addon after the input in the InputGroup stories, as coss documents.

## PR 4: overlays

- **Popover name** (_run_): `Popover.Title` and `Popover.Description` are plain elements, so the dialog has no name. Use Base UI's parts with `render`.
- **Popover close** (_run_): `modal` doesn't trap focus without a Close part. Add `Popover.Close`.
- **Popover layout** (_read_): tall content is cut off. Limit it to `--available-height` and let it scroll. Add `alignOffset`.
- **Toast** (_read_): it shares `z-50` with dialog backdrops, so a dialog opened later covers it. coss uses `z-60`.
- **AlertDialog** (_run_): changing `disablePointerDismissal` while it is open swaps the root and resets the content. Render one root.
- **Menu** (_read_): submenus open on the right in RTL. Use `inline-end`, flip the chevron and use logical paddings.
- **Dialog title** (_read_): a long one runs under the close button.
- **Motion** (_read_): Dialog and Toast ignore reduced motion.
- **iOS 26** (_read_): coss adds `supports-[-webkit-touch-callout:none]:absolute` to backdrops and `relative` to `body`.

Add:

- `Dialog.Panel`, optional: the body scrolls between the header and the footer. Without it, nothing changes.
- `portalProps` on every overlay's `Content`, Select and Autocomplete included, and on Toast's provider. `anchor` on Popover, Menu and Tooltip `Content`. Remove `Popover.Anchor`, which does nothing.
- `side="left"` on Drawer.
- A dialog that fades back when another opens on top of it, with Base UI's `--nested-dialogs`.
- BottomSheet's footer stays visible at a lower snap point. coss pads the popup by the snap offset and subtracts the keyboard's height. Check it in a real browser.

Document: an `AlertDialog` that waits for a request before closing, and a tooltip on a disabled button, which needs a wrapper.

## PR 5: display and setup

- **ScrollArea** (_run_): Base UI's inline `min-width: fit-content` beats `min-w-full`, so long text widens a vertical area. coss sets `minWidth: 0` inline. The focusable viewport has no focus ring, and the bar stays on the right in RTL.
- **Tabs** (_read_): a disabled tab looks enabled. Style `data-disabled:`, not `disabled:`.
- **Button** (_run_): `disabled` is dropped when `render` is another component, so a disabled `Dialog.Trigger` opens its dialog. A disabled link looks enabled and stays clickable.
- **Avatar** (_run_): the fallback stays round in a square avatar, and `keepMounted` shows the image and the initials side by side. `Avatar.Group` sets z-indexes that can cover the page: use `isolate` and CSS, not `cloneElement`.
- **Badge**: add `render`. Remove `expired`, `failed`, `inProgress`, `inReview`, `pending` and `submitted`, on web and React Native, and map the examples' statuses to the general variants.
- **Card**: add `render` to the root, `Card.Title` and `Card.Description`.
- **Table**: cells stay on one line and the table scrolls. Long text opts in with `whitespace-normal`.
- **Alert** (_run_): on phones the actions squeeze the text. Move them below it, as coss does.
- **Progress** (_run_): `value={null}` looks like 100%. Remove `indicatorClassName`, which duplicates `className`.
- **Fonts** (_run_): with no declared font, `--font-sans` refers to itself and text falls back to Times. Fix it in `packages/tokens/native.css` and check React Native.
- **README**: add `isolate` to the app root, and to `examples/web`. Fix "`Checkbox` / `Switch` with `Label`".
- **RTL** (_read_): use logical utilities in `styles/popup.ts`, `Progress` and `Table`.
- Remove `--animate-skeleton`, which nothing uses.
- Stories: add separators to Group's "With text", panels to the Tabs example, and stop using Progress as a static measure.
- Delete this file.

## Left out until an app needs it

- Context menu, `Menu.LinkItem`, menus that open as a sheet, anchored toasts.
- `Form.Slider`, Autocomplete icons.
- ScrollArea fade, Tabs sizes and underline, Avatar count, Table and Card variants.
- New components: skeleton, toggle, toggle group, segmented control, accordion, collapsible, number field, date picker, pagination, breadcrumb, empty, OTP field, command, meter, kbd, toolbar, preview card, sidebar, frame.

## Aligned with coss

Form.Select, Form.Autocomplete, Form.Label, Form.Description, Form.Error, Form.InputGroup, Tooltip, Group, Separator, Spinner, Text, Flex, Grid, XStack and YStack.
