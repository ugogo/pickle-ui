# @pickle-ui/core

Published as `@pickle-ui/tokens` up to 1.0.0-beta.11.

## 1.0.0-beta.14

### Minor Changes

- 7d64a33: `Card.Title` is 16px instead of 20px. For another size, set a class: `<Card.Title className="text-xl">`

### Patch Changes

- e27e55b: `buttonStyles` and `badgeStyles` no longer set the dark fill of `outline`, which each package draws its own way
- f93aa22: Add `toggleStyles`, the layout `Toggle.Group` shares between the web and React Native

## 1.0.0-beta.13

### Minor Changes

- 054cf32: Breaking: `Button` no longer has the `xl` and `icon-xl` sizes. Use `lg` and `icon-lg`, which are now 40px, as `xl` was
- 054cf32: Buttons, fields and tabs are 4px taller: `sm` is 32px, `md` 36px and `lg` 40px, icon buttons included. `xs` buttons stay 24px

## 1.0.0-beta.12

### Minor Changes

- 12839d8: **Breaking:** `Badge` loses its `destructive` variant. Use `error`.
- 12839d8: A new `--control` token outlines an unchecked `Checkbox` and `RadioGroup.Item`, and fills the track of `Switch` and `Slider`, at 3:1. They used `--input`, which barely showed.
- 96666c9: Add `styles/badge`, the styles `Badge` shares on both platforms, and `tv`. `base.css` replaces `typography.css` and `motion.css` as the stylesheet to import.
- 6c1983b: Add `styles/button`, the styles `Button` shares on both platforms.
- d872884: Add `styles/card`, the styles `Card` shares on both platforms.
- 7a37fa6: Add the styles the remaining components share on both platforms: `autocomplete`, `bottom-sheet`, `checkbox`, `dialog`, `field`, `flex`, `form`, `input`, `input-group`, `layout`, `menu`, `option-card`, `popover`, `popup`, `radio-group`, `separator`, `text` and `textarea`, under `styles/`.
- 19e7a52: Add `styles/tabs`, the styles `Tabs` shares on both platforms.
- 15c6585: - **Breaking:** Remove `--chart-1` … `--chart-5` and their utilities (`bg-chart-1`, …). No component used them. If your app does, declare them in your own stylesheet.
- 12839d8: **Breaking:** `InputGroup.Addon` sits before or after the input only: `align` no longer takes `block-start` or `block-end`.
- 12839d8: **Breaking:** `InputGroup.Textarea` and `Form.InputGroup.Textarea` are gone.
- 65def33: Every disabled part fades to the same `--opacity-disabled`, 60%, which an app can change. Most faded to 64%, and some, such as `Menu` rows, to 50%.
- 65def33: **Breaking:** Each step of the radius scale has a value of its own, from `--radius-xs` (4px) to `--radius-2xl` (18px). `--radius` and the `radius` option of `createTheme` are gone: set the steps you need, such as `--radius-lg: 0.75rem`. By default every corner looks the same, and `rounded-xs`, which `Checkbox` uses, is 4px instead of Tailwind's 2px.
- 15c6585: - **Breaking:** `@pickle-ui/tokens` is now `@pickle-ui/core`, and only `@pickle-ui/react` and `@pickle-ui/react-native` should import it. Apps that import one of those two have nothing to change. If your app imports `@pickle-ui/tokens` directly:
    - On the web, install `@pickle-ui/react` and import `@pickle-ui/react/theme.css` instead of `@pickle-ui/tokens/theme.css`, and `createTheme` and `themeToCss` from `@pickle-ui/react/theme`.
    - On React Native, install `@pickle-ui/react-native` and import `@pickle-ui/react-native/styles.css` instead of `@pickle-ui/tokens/native.css`, and `createTheme` from `@pickle-ui/react-native/theme`.

### Patch Changes

- 12839d8: `outline` and `outline-destructive` buttons stay opaque on hover and press in light themes, on a colored surface too.
- 12839d8: `secondary` and `secondary-destructive` buttons get darker on hover and press, where they faded before.
- 12839d8: A `Menu` submenu's chevron lines up with the check and the dot of the other rows, and the dot is the web's size.
- 12839d8: A long label no longer squashes a `Menu.Shortcut` over two lines.
- 12839d8: A `Checkbox` or a `RadioGroup.Item` sits on the first line of a label that wraps, and an unchecked radio has the shadow of an unchecked checkbox.
- 12839d8: Read-only `Checkbox`, `RadioGroup`, `Switch`, `RadioCards`, `CheckboxCards` and `ColorPicker.Area` no longer look clickable, a bare `Switch` has a pointer cursor, and the label, value and marks of a disabled `Slider` fade with it.
- 12839d8: The icon of a large `Badge` is 14px instead of 12px. On the web, a `Badge` or a `Card` that `render` makes a link or a button reacts to the pointer.
- 12839d8: A `Badge` longer than its container is cut with an ellipsis. On the web it overflowed, and on React Native it wrapped onto a second line, cut in half. On the web, its text now sits in a `data-slot="badge-text"` element.
- 1ad4cdc: `textStyles` sets the `code` variant in `font-mono`.
- 1ad4cdc: `menuStyles` sets the weight of `shortcut`.
- 12839d8: `--destructive` is red-600 in both themes, so white text on it reaches 4.5:1 on buttons.
- 12839d8: Destructive text (`Text`'s `tone="destructive"`, form errors, destructive menu items) uses `--destructive-subtle-foreground`, which reaches 4.5:1. `--destructive` stays for fills, icons and borders.
- 12839d8: In light mode, `Dialog` and `AlertDialog` have a darker border, which stands out from the backdrop.
- 12839d8: `Dialog` and `AlertDialog` look the same at every width: the title and the description start at the edge on phones too, and the buttons of a footer, in `Drawer` and `BottomSheet` too, sit in a row that wraps.
- 12839d8: `InputGroup` cuts a long addon short instead of pushing it out of the frame, and its input keeps room to type in.
- 12839d8: In dark mode, muted text is lighter, so it reaches 4.5:1 on popups, cards and tinted alerts.
- 001ee11: Fix every token color being empty on React Native: Uniwind dropped the light and dark values of `native.css`.
- 12839d8: `BottomSheet` stops at 672px wide on a large screen (`max-w-none` on its `Content` undoes it), and its grab bar shows in dark mode.
- 12839d8: A destructive `Button` darkens under the pointer and on press, in light mode too, so its label stays readable.
- 12839d8: `--info` is blue-600 and `--success-foreground` is emerald-950, so text on both fills reaches 4.5:1.
- 12839d8: `createTheme` lightens the dark `--ring` of a dark brand color until the focus outline reaches 3:1.

## 1.0.0-beta.11

### Minor Changes

- a9fc1ea: Add `motion.css`: the durations (`--duration-short`, `--duration-normal`, `--duration-long`), the `--ease-out-strong` curve and `--scale-enter` that the transitions of both component packages now share. A `transition-*` utility without a duration uses `--duration-normal`. Dialogs grow from 96%, as popups do, instead of 95%. Checkboxes, radios, option cards and `Switch` ease with `--ease-out-strong`, and a radio's dot grows from half its size instead of from nothing. On React Native, dialogs keep their fade when the system asks for less motion, as on the web.

### Patch Changes

- 8d48563: Drop the manifest fields that `exports` already covers: the `import` conditions, and the top-level `style` (with `main` and `types` in `@pickle-ui/tokens`).
- 8d48563: - With Uniwind, `native.css` alone no longer overflows the call stack on `font-sans`, `font-heading` and `font-mono`: text keeps the system font until you set `--font-sans`.
  - A `:root { --radius: … }` override now reaches elements inside a nested `.dark`.
  - `createTheme` darkens the light theme's `--ring` for pale brand colors, so focus outlines reach 3:1 on white.

## 1.0.0-beta.10

### Minor Changes

- 185aa59: Add `--text-caption` (10px), the size of `Tabs.Count` and `Badge`'s `sm`, as the `text-caption` utility.

### Patch Changes

- 983139b: The light theme's `--ring` is `neutral-500` instead of `neutral-400`, so focus outlines and focused field borders reach 3:1 contrast on the background (4.7:1, from 2.6:1).

## 1.0.0-beta.9

### Patch Changes

- 9d0a1ac: Remove the `--sidebar-*` tokens and their `*-sidebar-*` color utilities, which no component reads since `Sidebar` was removed; `createTheme` no longer writes them. Form fields put 8px instead of 10px between the label, the control and the description or error.
  
  Font weights follow one rule: 400 for text you read, 500 for text you act on or that names something, 600 for headings. Form errors and table footers drop to 400 on the web (errors on native too); `Menu`, `Select` and `Combobox` group labels rise to 500.
- 4af06f9: Ship the MIT license text, and leave test files out of the published package.
- 85ff172: `font-sans` and `font-mono` fall back to system stacks until the app declares `--font-sans` or `--font-mono`, instead of inheriting the surrounding font. Remove the unused `--animate-skeleton`.
- 2b182e3: Even out type and spacing: `text-small` gets a 16px line height so wrapped lines no longer touch, `h4` is semibold like the other headings, and on the web `Popover.Title` matches the dialog title's font and weight, popups take the `rounded-lg` radius that nests around their items, and `Select` group labels and the `Select` and `Progress` labels line up with their siblings.

## 1.0.0-beta.8

### Patch Changes

- a857d6c: Build with TypeScript 7. The emitted types are equivalent; unions are now written in sorted order.

## 1.0.0-beta.7

### Minor Changes

- 8fddb92: Align `@pickle-ui/react-native` with the web components. `@pickle-ui/tokens/typography.css` now holds the `Text` type scale (`--text-h1` … `--text-code`), shared by both packages' `base.css`. `Text` uses it and adds the `code` variant, `weight` and `truncate`; `Button` takes the web's dimensions (with a `hitSlop` to a 44pt touch target), adds the `destructive-outline` and `link` variants, the `xs`, `xl` and `icon-*` sizes, `loading` with the web's ring spinner and icon children; `Badge` gets every web variant and the `sm` / `md` / `lg` sizes; `Card` adds `Card.Action` and `Card.Footer` and the web's spacing, radius and title size.
- 0dab42a: Move `createTheme` and `themeToCss` to `@pickle-ui/tokens/theme`, so both platforms derive a theme from the same brand color. `@pickle-ui/react/theme` still exports both, and `@pickle-ui/react-native/theme` now exports `createTheme`. Fix `createTheme`'s `fonts.heading`, which the `font-heading` utility ignored: it now reads `--font-heading` and falls back to `--font-sans`.

## 1.0.0-beta.6

### Minor Changes

- d6036be: Add `@pickle-ui/tokens/native.css` for React Native apps using Uniwind. The light and dark values are now Uniwind themes; `theme.css` imports them and keeps the `.dark` class working on the web. The `dark` variant in `@pickle-ui/react/base.css` now also matches the element that carries the `.dark` class.

## 1.0.0-beta.5

### Patch Changes

- 7dbfc2a: Publish the design tokens as `@pickle-ui/tokens`. `@pickle-ui/react` now installs it and its `theme.css` re-exports `@pickle-ui/tokens/theme.css`, so existing imports keep working.
