# @pickle-ui/react-native

## 1.0.0-beta.23

### Patch Changes

- a16b364: The shipped source files have kebab-case names, like the subpaths: `src/components/form/checkbox-cards.stories.tsx`, not `CheckboxCards.stories.tsx`. Imports don't change.
- 9b199f3: The error of a `Form.Field` shows on a device: only its empty space opened.

## 1.0.0-beta.22

### Minor Changes

- 7d64a33: `Card.Title` is 16px instead of 20px. For another size, set a class: `<Card.Title className="text-xl">`
- f93aa22: Add `Toggle`, a button that stays pressed, `Toggle.Group`, toggles that share one value, and `Form.ToggleGroup`, which binds it to a form. `required` on the group keeps one on

### Patch Changes

- Updated dependencies [7d64a33]
- Updated dependencies [e27e55b]
- Updated dependencies [f93aa22]
  - @pickle-ui/core@1.0.0-beta.14

## 1.0.0-beta.21

### Minor Changes

- 054cf32: Breaking: `Button` no longer has the `xl` and `icon-xl` sizes. Use `lg` and `icon-lg`, which are now 40px, as `xl` was
- 054cf32: Buttons, fields and tabs are 4px taller: `sm` is 32px, `md` 36px and `lg` 40px, icon buttons included. `xs` buttons stay 24px
- da13e19: `Menu.RadioGroup` is typed by its value: `onValueChange` hands back the type `value` holds. On the web, it needs Base UI 1.10

### Patch Changes

- Updated dependencies [054cf32]
- Updated dependencies [054cf32]
  - @pickle-ui/core@1.0.0-beta.13

## 1.0.0-beta.20

### Minor Changes

- 12839d8: `Menu.Item`, `Menu.CheckboxItem`, `Menu.RadioItem` and `Menu.SubTrigger` take `classNames={{ label: '…' }}` for their text.
- 12839d8: **Breaking:** `Badge` loses its `destructive` variant. Use `error`.
- 12839d8: `RadioGroup` takes `invalid`, which marks every item, as `RadioCards` does.
- 15c6585: - **Breaking:** Remove `--chart-1` … `--chart-5` and their utilities (`bg-chart-1`, …). No component used them. If your app does, declare them in your own stylesheet.
- 12839d8: `Autocomplete.Input` takes `size="sm"`, 28px like `Input`.
- 12839d8: `Form.Field` takes `disabled`: it disables its controls and fades its label, as on the web. A disabled form fades its labels too.
- 12839d8: **Breaking:** `InputGroup.Addon` sits before or after the input only: `align` no longer takes `block-start` or `block-end`.
- 001ee11: Add `Autocomplete` and `Form.Autocomplete`, with the web's parts: a text input that lists suggestions as the user types. The list follows its input while the screen scrolls or the keyboard opens, and a pick keeps the keyboard up.
- 12839d8: **Breaking:** `Badge` no longer sets its own alignment, so a `Button`, a `Tabs.Tab` or any row centers it. Alone in a column, it stretches as a `Button` does: give it `className="self-start"`.
- 96666c9: Add `Badge.Icon`: `<Badge.Icon icon={IconCheck} />` draws the icon in the color, size and opacity it has on the web, with no `useColorToken`. `Badge` takes the styles both packages share from `@pickle-ui/core`.
  
  - `Badge` numbers all have the same width, as on the web.
- 6c1983b: Add `Button.Icon`, `Menu.Icon` and `InputGroup.Icon`: `<Button.Icon icon={IconPlus} />` draws the icon in the color, size and opacity it has on the web, with no `useColorToken`. `Button` takes the styles both packages share from `@pickle-ui/core`.
  
  - A `Button` icon next to a label sits 2px closer to the edge, as on the web.
  - The loading spinner of an `outline-destructive` `Button` takes the label's color, like the other variants'.
- d872884: `Card` takes the styles both packages share from `@pickle-ui/core`.
  
  - **Breaking:** `Card.Action` is gone, and `Card.Header` is a plain column. To put a button beside the title, make the header a row:
  
    ```tsx
    <Card.Header className="flex-row items-start">
      <YStack className="flex-1" gap={1.5}>
        <Card.Title>Team plan</Card.Title>
        <Card.Description>Billed monthly</Card.Description>
      </YStack>
      <Button size="sm">Edit</Button>
    </Card.Header>
    ```
  
  - `Card.Content` fills a card taller than its parts, so the footers of cards in one row line up.
  - A shadow class on `Card`, such as `shadow-md`, draws at its full strength.
- 65def33: **Breaking:** every inner part is styled through `classNames`. `labelClassName` on `Button`, `Badge`, `Tabs.Tab` and `Tabs.Count` becomes `classNames={{ label }}`.
- 7a37fa6: The components that also exist on the web take the styles both packages share from `@pickle-ui/core`, and get closer to the web's look:
  
  - The popups of `Menu`, `Popover` and `Autocomplete` have the web's stronger shadow.
  - The content of `Dialog.Panel` sits 4px closer to the header and the footer.
  - A pressed destructive `Menu.Item` is darker in dark mode.
  - Rows of `Menu` and `Autocomplete`, and the titles of `Dialog`, `AlertDialog`, `BottomSheet` and `Popover`, use the `popover-foreground` color, not `foreground`.
  - Beside an inline addon, the text of an `InputGroup.Input` starts 2px closer to it in `sm` and 2px further in `lg`.
  - **Breaking:** the parts of `InputGroup` show in the order they are written, whatever their `align`. Move a leading `InputGroup.Addon` before the input.
  - **Breaking:** `InputGroup` draws no line between two inputs. Add `border-s` to the second.
  - **Breaking:** `InputGroup.Button` takes `align` `inline-start` or `inline-end` only.
  - The corners of `InputGroup.Button` follow the frame's, as on the web.
  - **Breaking:** `Dialog.Title`, `AlertDialog.Title` and `Popover.Title` no longer take `tone`, as on the web. Pass a text color in `className`.
  - The lines of `Popover.Description` are 1px shorter, as on the web.
  - An indeterminate `Checkbox` keeps the shadow of an unchecked one.
  - In a browser, every disabled `Menu` row fades. Only some did.
- 19e7a52: Add `orientation="vertical"` to `Tabs`, as on the web: the tabs stack in a column.
  
  A `Tabs.List` with more tabs than fit scrolls the selected one into view and fades the ends past which tabs hide, as on the web. `className` and `style` now go to a `View` around the `ScrollView`; the other props and `ref` still reach the `ScrollView`.
  
  - `Tabs.Tab` changes its fill when pressed, selected or not. It used `accent`, which is the tab's own color in the default theme, and the selected tab had no pressed look.
  - The digits of `Tabs.Count` sit closer together.
  - `Tabs.Tab` sets `data-active` and `data-disabled`, as on the web.
- 65def33: Every disabled part fades to the same `--opacity-disabled`, 60%, which an app can change. Most faded to 64%, and some, such as `Menu` rows, to 50%.
- 65def33: **Breaking:** Each step of the radius scale has a value of its own, from `--radius-xs` (4px) to `--radius-2xl` (18px). `--radius` and the `radius` option of `createTheme` are gone: set the steps you need, such as `--radius-lg: 0.75rem`. By default every corner looks the same, and `rounded-xs`, which `Checkbox` uses, is 4px instead of Tailwind's 2px.

### Patch Changes

- 12839d8: A loading `Button` hides a badge, or any other child with a color of its own, under its spinner.
- 12839d8: `outline` and `outline-destructive` buttons stay opaque on hover and press in light themes, on a colored surface too.
- 12839d8: `secondary` and `secondary-destructive` buttons get darker on hover and press, where they faded before.
- 12839d8: A `Menu` submenu's chevron lines up with the check and the dot of the other rows, and the dot is the web's size.
- 12839d8: A menu taller than the screen scrolls, where its last items were out of reach.
- 12839d8: A long label no longer squashes a `Menu.Shortcut` over two lines.
- 12839d8: `Tabs.Tab`, and `Button` in `xs` and `sm`, take a touch 4pt past each side, for a short label such as "OK".
- 12839d8: The fill of a checked invalid `Checkbox` follows the corners of its border, with no gap.
- 12839d8: A checked invalid `Checkbox` keeps its destructive border, now as strong as the one of `RadioGroup`.
- 12839d8: A `Checkbox` or a `RadioGroup.Item` sits on the first line of a label that wraps, and an unchecked radio has the shadow of an unchecked checkbox.
- 12839d8: A checked invalid card has a border twice as thick in `RadioCards` and `CheckboxCards`, and the error border keeps its full color in dark mode there and in `RadioGroup`.
- 12839d8: Text inside a fragment gets its label in `RadioCards`, `CheckboxCards`, `Button`, `Badge`, `Menu`, `Tabs` and `Autocomplete`. It landed in a view, which React Native refuses.
- 12839d8: The icon of a large `Badge` is 14px instead of 12px. On the web, a `Badge` or a `Card` that `render` makes a link or a button reacts to the pointer.
- 12839d8: A `Badge` longer than its container is cut with an ellipsis. On the web it overflowed, and on React Native it wrapped onto a second line, cut in half. On the web, its text now sits in a `data-slot="badge-text"` element.
- 12839d8: The `code` variant of `Text` takes its corners from the radius scale (`--radius-xs`), so an app's scale reaches it.
- 12839d8: `Spinner` draws a ring as large as the web's: 20px instead of 18px at the default size.
- 12839d8: A new `--control` token outlines an unchecked `Checkbox` and `RadioGroup.Item`, and fills the track of `Switch` and `Slider`, at 3:1. They used `--input`, which barely showed.
- 12839d8: `--destructive` is red-600 in both themes, so white text on it reaches 4.5:1 on buttons.
- 12839d8: Destructive text (`Text`'s `tone="destructive"`, form errors, destructive menu items) uses `--destructive-subtle-foreground`, which reaches 4.5:1. `--destructive` stays for fills, icons and borders.
- 12839d8: In light mode, `Dialog` and `AlertDialog` have a darker border, which stands out from the backdrop.
- 12839d8: `Dialog` and `AlertDialog` look the same at every width: the title and the description start at the edge on phones too, and the buttons of a footer, in `Drawer` and `BottomSheet` too, sit in a row that wraps.
- 12839d8: `Spinner` starts with its gap at the top right, like the web one.
- 12839d8: `InputGroup` cuts a long addon short instead of pushing it out of the frame, and its input keeps room to type in.
- 12839d8: `Autocomplete.Input` hides its clear button while it is disabled or read-only.
- 12839d8: A disabled button in a disabled `InputGroup` no longer fades twice. On React Native, the group's outline follows its inputs only, not its buttons.
- 12839d8: Placeholders use the full muted color, so they pass the 4.5:1 contrast ratio.
- 12839d8: A `Menu` item cuts a long label to one line with an ellipsis, rather than wrap it.
- 12839d8: In dark mode, muted text is lighter, so it reaches 4.5:1 on popups, cards and tinted alerts.
- 391d65e: A shadow set through `className` on an outline `Button` (`shadow-md`) shows at full strength. It took the faint color of the button's own.
- 001ee11: Draw the close icon of `Dialog` and `BottomSheet` at the web's size: it was a quarter larger.
- 1ad4cdc: Set the `code` variant of `Text` in `--font-mono`, by default the platform's monospace font. A `font-*` class now replaces it.
- 12839d8: The error of a `Form.Field` opens and fades in, and closes the same way, as on the web.
- 12839d8: The focus outline of `Input`, `Textarea`, `InputGroup` and `Autocomplete.Input` grows in, as on the web.
- 1ad4cdc: Draw a focused field's outline like the web: 2px in the solid `ring` color, or `destructive` when invalid.
- 1ad4cdc: `Menu.Shortcut` is medium weight, as on the web.
- 12839d8: The text size of `Input` and `InputGroup` is `--text-field`, which an app can override.
- 12839d8: `AlertDialog.Header` scrolls when the text is taller than the screen, so the buttons stay in reach.
- 12839d8: Android's back button calls the current `onOpenChange` of a `Dialog`, `AlertDialog`, `Popover` or `Menu`, not the one it opened with.
- 12839d8: On the web, the dark `BottomSheet` gets its background back.
- 12839d8: `Popover.Title` and `BottomSheet.Title` have the `heading` role, as `Dialog.Title` does: tests find them with `getByRole('heading')`.
- 12839d8: A `Button` trims its padding beside an icon that comes in a fragment.
- 12839d8: A destructive `Button` darkens under the pointer and on press, in light mode too, so its label stays readable.
- 12839d8: The touch area of a labelled `Checkbox` stops at 44pt, so it no longer reaches into the next one.
- 12839d8: The header of a `Dialog` scrolls when it is taller than the screen, as with a large text size. It pushed the footer off the screen.
- 12839d8: On iOS, the text of an `AlertDialog` and a `Dialog.Panel` that fit no longer move when dragged.
- 12839d8: The label of a `Button` or a `Tabs.Tab` stays on one line and ends in an ellipsis. It wrapped and spilled out of the button.
- 12839d8: `--info` is blue-600 and `--success-foreground` is emerald-950, so text on both fills reaches 4.5:1.
- 65def33: The text of a `lg` `Textarea` starts 2px further from the edge, level with an `Input`.
- 12839d8: `createTheme` lightens the dark `--ring` of a dark brand color until the focus outline reaches 3:1.
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [96666c9]
- Updated dependencies [6c1983b]
- Updated dependencies [d872884]
- Updated dependencies [1ad4cdc]
- Updated dependencies [1ad4cdc]
- Updated dependencies [7a37fa6]
- Updated dependencies [19e7a52]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [15c6585]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [001ee11]
- Updated dependencies [65def33]
- Updated dependencies [12839d8]
- Updated dependencies [65def33]
- Updated dependencies [15c6585]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
- Updated dependencies [12839d8]
  - @pickle-ui/core@1.0.0-beta.12

## 1.0.0-beta.19

### Minor Changes

- 9f5925b: Add `AlertDialog`, built on `@rn-primitives` like `Dialog`, to confirm an action before it runs. On screens 640pt wide and up, dialogs align their text to the start and put their actions in a row, as on the web.
- 8d48563: Add `disablePointerDismissal` to `Dialog`, to keep it open when the backdrop is pressed.
- a5cc774: Add `Dialog`, built on `@rn-primitives`, and `PortalHost`, which the app mounts at its root for overlays to render in.
- 14ee47a: Add `Menu`, built on `@rn-primitives` like `Popover`: a list of actions, checkboxes and radios that opens from a button, with submenus that open in place.
- 6d3f1c5: Add `Popover`, built on `@rn-primitives` like `Dialog`: content that opens above or below its trigger.

### Patch Changes

- a9fc1ea: Add `motion.css`: the durations (`--duration-short`, `--duration-normal`, `--duration-long`), the `--ease-out-strong` curve and `--scale-enter` that the transitions of both component packages now share. A `transition-*` utility without a duration uses `--duration-normal`. Dialogs grow from 96%, as popups do, instead of 95%. Checkboxes, radios, option cards and `Switch` ease with `--ease-out-strong`, and a radio's dot grows from half its size instead of from nothing. On React Native, dialogs keep their fade when the system asks for less motion, as on the web.
- eb2cd05: On screens 640pt wide and up, `BottomSheet.Footer` puts its actions in a row at the end, as on the web.
- 8d48563: - Interpolated text (`{count} items`) is one label in `Button`, `Badge`, `Tabs.Tab`, `Menu` items, `InputGroup.Addon` and the option cards, with no gap around the number.
  - `Dialog` and `AlertDialog` titles and descriptions apply `truncate`, `numberOfLines`, margins and padding on iOS and Android.
  - `Tabs.Tab` runs its own `onPress` and still selects the tab.
  - `Grid`'s `align` wins over `placeItems`, as on the web.
  - Check marks and the `Menu` submenu chevron draw correctly in right-to-left layouts.
  - A long `Menu` label next to an icon wraps inside its row.
  - The first overlay an app opens no longer scales when the system asks for less motion.
  - `Button`'s loading spinner follows the `xs` and `xl` sizes.
  - `Card.Header` finds a `Card.Action` inside a fragment.
  - An app's CSS leaves out the classes only the stories use.
- 8d48563: Form fixes:
  
  - `Form.Field`'s `error` marks its control as invalid, as on the web, and `error={false}` no longer hides React Hook Form's message.
  - `Form.RadioGroup` marks its radios as invalid with its field.
  - Form controls are disabled with a form that has `disabled: true`.
  - Pressing a checkbox, radio or card marks its field as touched, so `onBlur` and `onTouched` rules run on the press.
  - `form.reset()` clears `Form.RadioGroup` and `Form.RadioCards` in a form without default values.
  - VoiceOver announces `Form.Error`.
  - `onPress` on `Checkbox`, `CheckboxCards.Item`, `InputGroup.Addon`, `RadioCards.Item` and `RadioGroup.Item` runs with the part's own action instead of replacing it.
  - `size` on `InputGroup.Input` sizes the group, and a divider separates two inputs in one group.
  - `RadioGroup` and `RadioCards` take `value={null}` for no choice.
  - A long `Checkbox` or `RadioGroup.Item` label wraps inside its row.
  - A tap on the bottom of a labelled radio no longer picks the next one: its touch target stops halfway to the next row.
- 8d48563: Drop the manifest fields that `exports` already covers: the `import` conditions, and the top-level `style` (with `main` and `types` in `@pickle-ui/tokens`).
- 8d48563: - Export `FormButtonProps`.
  - `cn` takes nested arrays, like the web's.
  - The install steps include `react-hook-form`, and the agent skill covers `Menu` and `BottomSheet`'s `snapPoints`.
- Updated dependencies [a9fc1ea]
- Updated dependencies [8d48563]
- Updated dependencies [8d48563]
  - @pickle-ui/tokens@1.0.0-beta.11

## 1.0.0-beta.18

### Minor Changes

- 2753e4d: `RadioGroup` and `RadioCards` are typed by their value: `onValueChange` hands back the type `value` holds, and on the web a `null` value checks no radio.

## 1.0.0-beta.17

### Minor Changes

- 185aa59: Add `Tabs.Count`, a number beside a tab's label. React Native gets `Tabs`, with the web's parts.

### Patch Changes

- 4d37821: Set the titles of `Dialog`, `AlertDialog`, `Drawer` and `BottomSheet` in medium weight (500) instead of semibold.
- Updated dependencies [185aa59]
- Updated dependencies [983139b]
  - @pickle-ui/tokens@1.0.0-beta.10

## 1.0.0-beta.16

### Minor Changes

- da5fbf8: Add `RadioCards` and `CheckboxCards`, radio and checkbox groups drawn as cards, with `Item` and `Indicator`, and their `Form.RadioCards` and `Form.CheckboxCards` bindings.

## 1.0.0-beta.15

### Patch Changes

- cad2775: Keep `cn` and `tv` merging as before with tailwind-merge 3.7.3: `truncate` still drops `text-pretty` and `text-balance`, and a font size keeps an earlier `leading-*`.

## 1.0.0-beta.14

### Minor Changes

- 85ff172: **Breaking:** remove the `expired`, `failed`, `inProgress`, `inReview`, `pending` and `submitted` Badge variants, as on the web. Use `secondary`, `error`, `info`, `warning`, `warning` and `info`.
- 85ff172: **Breaking:** `Form.Field` shows its description and its error together, the error last, as on the web. The error used to replace the description.
- 1bd38c2: **Breaking:** `Form.Input` in a `Form.InputGroup` becomes `Form.InputGroup.Input`. Left as is, it draws a second frame and the group doesn't show its state. `Form.InputGroup` also has the other `InputGroup` parts: `Addon`, `Button` and `Text`.

### Patch Changes

- 1ef0a32: The README and the agent skill are reorganized around what a new user, or their agent, needs first.
  
  - A components table lists each component's parts, variants and sizes.
  - The forms guide gains the Zod setup and the empty value of a `Select`.
  - Every component's stories, which ship in `src`, now start with usage examples to copy. The grid of variants is the last story, `Review`.
  - Each skill is a list of steps, with a table to choose a component on the web, and sends agents to those usage stories.
- 72dced9: An unchecked `RadioGroup.Item` gets the dark fill of an unchecked `Checkbox`, so it shows in dark mode.
- 4751a97: Every form label has one look. A disabled `Checkbox`, `Switch` or `RadioGroup.Item` fades to 64% with its label, like a disabled `Input`; on the web `Form.Label` and `Select.Label` fade to 64% instead of 50%. Toggle labels keep the normal line height, so one that wraps no longer has its lines touching and their rows are slightly taller.
- 9d0a1ac: Remove the `--sidebar-*` tokens and their `*-sidebar-*` color utilities, which no component reads since `Sidebar` was removed; `createTheme` no longer writes them. Form fields put 8px instead of 10px between the label, the control and the description or error.
  
  Font weights follow one rule: 400 for text you read, 500 for text you act on or that names something, 600 for headings. Form errors and table footers drop to 400 on the web (errors on native too); `Menu`, `Select` and `Combobox` group labels rise to 500.
- 2b182e3: Paddings are whole even pixel values: buttons, inputs, textareas, input groups, groups and combobox chips drop the 1px border offset, and the switch track insets its thumb by 2px (now 32×20). Badges get 4px of vertical padding: `sm` 20px, `md` 24px, `lg` 28px, and `h1` / `h2` track at `-0.025em` like the smaller headings. Table rows are whole pixels: the table separates its borders and draws them on the cells.
- 12a0040: A `Form.Field` and its control now re-render only when their own error changes, not each time another field validates.
- 87b39ce: The sources of `Flex`, `Grid`, `XStack` and `YStack` move to `src/components/layout`. Their subpaths don't change. Each story file now holds three usage stories at most.
- 4af06f9: Ship the MIT license text, and leave test files out of the published package.
- 9d0a1ac: `Drawer` is now `BottomSheet` (`@pickle-ui/react-native/bottom-sheet`), matching the web's `BottomSheet`; its parts and props are unchanged.
- 61a6fe1: An `InputGroup.Input` wrapped in another component now gives its group the disabled and invalid frame. The group's focus ring also shows while a button in it has focus, as with a hardware keyboard. `Form.InputGroup` takes its invalid frame only from its inputs: a plain `InputGroup.Input` in it needs its own `invalid`, where the field's error used to mark the frame.
- 9849dca: **Breaking:** `Input` and `Textarea` render one `TextInput`, without a wrapper, and draw their focus ring with `outline`. `classNames.input` and `classNames.textarea` are gone: use `className`, which now styles the field itself.
  
  - A disabled, focused or invalid field keeps its shadow, and an invalid field's ring in dark mode is as light as on the web.
  - The text of a disabled `InputGroup` is no longer dimmed twice. An `Input` with `unstyled` no longer dims when disabled.
- 2246cc3: A `Form.Input`, `Form.Textarea` or `Form.Checkbox` with its own `name` is marked invalid from that name's errors, with or without a `Form.Field`. An input or radio group with its own `accessibilityLabel` or `aria-label` is no longer also named by the field's label. A `Form.Checkbox` without a label of its own is now also linked to the field's label with `aria-labelledby`. Pressing a field's label, or an addon of an `InputGroup`, focuses the first input in it, where it used to focus the last. The error thrown for a control without a name now reads like the web's.
- 480a0ac: The first checkbox or radio animation after launch follows the system's Reduce Motion setting. Tailwind CSS 4.2 is now the minimum version.
- 4fb2c15: Leave a Storybook-only helper out of the published package.
- 726b097: Internal: components read their props without renaming them. No behavior change.
- 2b182e3: Apply design review feedback. Removed: the `Sidebar` component and the `sm` size of `Combobox.Input`. Menu, Select and Combobox items are medium weight like buttons; inputs, textareas, input groups and combobox chips darken their border on hover like the select trigger; `Select` lists keep their inner padding without a group; buttons trim 2px of padding on the side holding an icon next to a label (`data-icon-start` / `data-icon-end`) on web and native, unless `className` sets its own padding; badges get more horizontal padding; the slider thumb shows its ring on keyboard focus; alert actions sit top-right; tabs are 32px tall like `md` buttons, with a 44px touch area; headings are tracked tighter on web and native.
- 9d0a1ac: `BottomSheet` keeps 8px (16px from `sm`) off the screen's sides. `Tabs.Tab` shrinks while pressed like a button. A checkbox's fill fades and its check draws itself from the left, and a radio's dot scales and fades, on web and native. Values already set when a field mounts don't animate, and native follows the system's Reduce Motion setting like the web.
- 72dced9: Storybook is now the documentation, and the README holds the install steps and links.
  
  - The sidebar groups components by purpose (Actions, Forms, Layout, Content, Overlays, Feedback), under the Getting started, Theming and Recipes guides.
  - Each docs page opens with what the component is for, then its examples, then its props. Every component gains that one-line JSDoc.
  - The review grid, `All`, is renamed `Review`. It draws overlays open and forces hover, focus and pressed states.
  - The components table, composition rules, forms and theming guides move from the README to `skills/<skill>/references`, shipped with the agent skill.
  - The recipes are stories in `src/recipes/Recipes.stories.tsx`.
- b4a6999: Components build their classes with `tailwind-variants` instead of `class-variance-authority`. They look the same.
  
  - **Breaking:** variant props no longer accept `null`. Leave the prop out, or pass `undefined`, to get the default.
  - `buttonVariants`, `badgeVariants` and `textVariants` (web) take the same arguments. They now drop a class that a later one overrides, and their `className` wins without `cn`.
- 87b39ce: `Form` leaves 16px between its fields instead of 24px, and `Spinner` turns in 0.6s instead of 1s.
- 2b182e3: Even out type and spacing: `text-small` gets a 16px line height so wrapped lines no longer touch, `h4` is semibold like the other headings, and on the web `Popover.Title` matches the dialog title's font and weight, popups take the `rounded-lg` radius that nests around their items, and `Select` group labels and the `Select` and `Progress` labels line up with their siblings.
- Updated dependencies [9d0a1ac]
- Updated dependencies [4af06f9]
- Updated dependencies [85ff172]
- Updated dependencies [2b182e3]
  - @pickle-ui/tokens@1.0.0-beta.9

## 1.0.0-beta.13

### Minor Changes

- 1ffcaaf: `Form` takes a form whose resolver output differs from its typed values, as React Hook Form does: `FormProps<FormValues, Output>` types `form` as `UseFormReturn<FormValues, unknown, Output>` and `onSubmit` as `SubmitHandler<Output>`. `Output` defaults to `FormValues`.

## 1.0.0-beta.12

### Patch Changes

- 0006bb2: Lower the minimum `@tabler/icons-react` (3.44) and `tailwind-merge` (3.6) versions back to what the components need, so apps that wait a day before installing a new release can install this one the day it ships.

## 1.0.0-beta.11

### Minor Changes

- 70c37db: Ship an agent skill in the package (`skills/pickle-ui-react/SKILL.md`, `skills/pickle-ui-react-native/SKILL.md`) that points coding agents at the README and component sources of the installed version.

### Patch Changes

- a857d6c: Build with TypeScript 7. The emitted types are equivalent; unions are now written in sorted order.
- b459168: Upgrade dependencies: Base UI 1.9 makes `Menu.Trigger` report `aria-expanded="true"` while its menu is open, and both packages move to tailwind-merge 3.7.
- Updated dependencies [a857d6c]
  - @pickle-ui/tokens@1.0.0-beta.8

## 1.0.0-beta.10

### Patch Changes

- be3aeee: `Form` sends one submit at a time: the return key in `Form.Input` no longer sends a second one while the first runs.

## 1.0.0-beta.9

### Minor Changes

- 8c3b47a: Add the `separator` prop to `XStack` and `YStack`. `true` renders a decorative `Separator` between each two children, vertical in an `XStack` and horizontal in a `YStack`; a function renders its own node there, given the separator's index and orientation.

## 1.0.0-beta.8

### Minor Changes

- ea12e72: Add the `ghost-destructive` and `secondary-destructive` `Button` variants: `ghost` and `secondary` in the destructive colours.

  **Breaking:** the `destructive-outline` `Button` variant is renamed `outline-destructive`, so each destructive variant follows its base (`data-variant` changes too).

## 1.0.0-beta.7

### Patch Changes

- 72d98a3: On iOS, `Drawer.Content` lays out at the window's width from its first render, so its text wraps from the start.

## 1.0.0-beta.6

### Minor Changes

- f7b7fd7: `Drawer` takes `snapPoints`, as Base UI's: the sheet rests at those heights and `Drawer.Panel` fills the space they leave. The content now takes the sheet's width on iOS, so its text wraps, and starts 12pt lower on iOS, clear of the grabber; on Android it starts right under Material's grabber row. On the web, the sheet now follows a downward drag, no longer pads the content and places its grabber where iOS draws it.

## 1.0.0-beta.5

### Minor Changes

- 0c5768f: Install `@expo/ui` (`npx expo install @expo/ui`): it is a new peer dependency, imported by the package root. It brings `Drawer`, the platform's bottom sheet through Expo UI's `BottomSheet`, sized to its content, with the web's header, panel and footer parts.

### Patch Changes

- 0c5768f: Stop clipping the top of `Card.Title` on iOS: it keeps the type scale's line height instead of `leading-none`.
- 0c5768f: `Form.Label` uses the default line height, like `Form.Description` and `Form.Error`, so a field's label, description and error are spaced the same.

## 1.0.0-beta.4

### Patch Changes

- e87d0b4: A `Text` nested in another `Text` now inherits its parent's color, font and size, and only applies the props it's given.

## 1.0.0-beta.3

### Minor Changes

- b77221b: Apply the app's font: every component that renders text (`Text`, `Card.Title` and `Card.Description`, `Badge` and `Button` labels, `Input`, `Textarea`, `InputGroup`, the `Checkbox` and `RadioGroup.Item` labels and the `Form` parts) now uses `--font-sans`, and `h1`, `h2` and `Card.Title` use `--font-heading`, like `@pickle-ui/react`. Set `--font-sans` to one family name and load its faces with expo-font. Without it, text keeps the system font: `styles.css` and `base.css` give the font variables native defaults, so a `font-sans`, `font-heading` or `font-mono` class no longer overflows the stack when the app sets no font.

### Patch Changes

- f3d2abe: Fix the findings of react-doctor 0.9: `useLazyRef` no longer writes to a ref while rendering, the hidden form input follows its control's size through `useSyncExternalStore` instead of an effect, and `Input`, `Checkbox` and `Card.Header` are split into smaller pieces with the same output.

## 1.0.0-beta.2

### Minor Changes

- a064f4c: Add `Form`, the React Hook Form bindings of `@pickle-ui/react`: `Form.Field`, `Form.Input`, `Form.Textarea`, `Form.InputGroup`, `Form.Checkbox`, `Form.RadioGroup`, `Form.Button`, `Form.Label`, `Form.Description` and `Form.Error`. `react-hook-form` becomes a peer dependency, as on the web. `Form.Button` and the return key in `Form.Input` submit the form, since React Native has no `<form>`.
- 27f95b9: Add `Input`, `Textarea`, `Checkbox`, `RadioGroup`, `InputGroup` and `Spinner`, with the names and sizes of `@pickle-ui/react`. Fields take `invalid` and `disabled` props in place of the web's `aria-invalid` and `disabled` attributes, and `Checkbox` and `RadioGroup.Item` style their row and label text through `classNames.field` and `classNames.label`, since text styles don't cascade on native.
- 36c3510: Add `Flex`, `XStack`, `YStack`, `Grid` and `Separator`, with the props of `@pickle-ui/react` except `as`. `Grid` is built from rows of equal cells, since React Native has no CSS grid: items can't stretch to their cell's height (give them `flex-1`), and the `dense` flows place them like `row` and `column`.

### Patch Changes

- 56c867e: Set `Button` labels to the text sizes `@pickle-ui/react` uses from `sm` up: 14px at `md` (was 16px), 12px at `xs` and 16px at `xl`. The web's larger phone sizes only stop iOS Safari zooming into focused fields, which native apps don't do.

## 1.0.0-beta.1

### Minor Changes

- 8fddb92: Align `@pickle-ui/react-native` with the web components. `@pickle-ui/tokens/typography.css` now holds the `Text` type scale (`--text-h1` … `--text-code`), shared by both packages' `base.css`. `Text` uses it and adds the `code` variant, `weight` and `truncate`; `Button` takes the web's dimensions (with a `hitSlop` to a 44pt touch target), adds the `destructive-outline` and `link` variants, the `xs`, `xl` and `icon-*` sizes, `loading` with the web's ring spinner and icon children; `Badge` gets every web variant and the `sm` / `md` / `lg` sizes; `Card` adds `Card.Action` and `Card.Footer` and the web's spacing, radius and title size.
- 0dab42a: Move `createTheme` and `themeToCss` to `@pickle-ui/tokens/theme`, so both platforms derive a theme from the same brand color. `@pickle-ui/react/theme` still exports both, and `@pickle-ui/react-native/theme` now exports `createTheme`. Fix `createTheme`'s `fonts.heading`, which the `font-heading` utility ignored: it now reads `--font-heading` and falls back to `--font-sans`.

### Patch Changes

- Updated dependencies [8fddb92]
- Updated dependencies [0dab42a]
  - @pickle-ui/tokens@1.0.0-beta.7

## 1.0.0-beta.0

### Major Changes

- f7d1414: Add `@pickle-ui/react-native`: `Badge`, `Button`, `Card`, `Text`, `cn` and `useColorToken` for Expo apps, styled with Pickle's tokens through Uniwind.
