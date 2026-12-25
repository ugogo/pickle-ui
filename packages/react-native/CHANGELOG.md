# @pickle-ui/react-native

## 1.0.0-beta.20

### Minor Changes

- 001ee11: Add `Autocomplete` and `Form.Autocomplete`, with the web's parts: a text input that lists suggestions as the user types. The list follows its input while the screen scrolls or the keyboard opens, and a pick keeps the keyboard up.

### Patch Changes

- 001ee11: Draw the close icon of `Dialog` and `BottomSheet` at the web's size: it was a quarter larger.
- Updated dependencies [001ee11]
  - @pickle-ui/tokens@1.0.0-beta.12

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
