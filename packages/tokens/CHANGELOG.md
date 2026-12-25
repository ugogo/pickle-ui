# @pickle-ui/tokens

## 1.0.0-beta.12

### Patch Changes

- 001ee11: Fix every token color being empty on React Native: Uniwind dropped the light and dark values of `native.css`.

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
