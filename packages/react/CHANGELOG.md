# @pickle-ui/react

## 1.0.0-beta.20

### Patch Changes

- dbc1b02: `Button`, `Tabs`, `Group`, `Input`, `Textarea`, `Combobox` and `InputGroup` keep their desktop text size at every width: 14px for fields and buttons, 12px for `xs` buttons and 16px for `xl` ones. Below 640px they no longer step up one size. iOS Safari zooms into a focused field below 16px: add `maximum-scale=1` to the viewport meta tag to avoid it (see the README).

## 1.0.0-beta.19

### Minor Changes

- c5ce755: Add `BottomSheet`, a sheet that rises from the bottom edge with a grab bar and closes on a swipe down. It grows with its content up to the viewport less 3rem, scrolls in `BottomSheet.Panel`, and rises above the phone's keyboard and home indicator. `snapPoints`, listed from the lowest, rest it at heights in between, as on Base UI's `Drawer`: below the top one, a swipe in the Panel moves the sheet instead of scrolling. It opens from a Base UI `Drawer.createHandle()` handle, as `Drawer` does.

## 1.0.0-beta.18

### Minor Changes

- a4d48cf: **Breaking:** `Tabs.Indicator` is removed. Its sliding fill and each tab's own colours ran on two clocks, so fast clicks flashed a label on the wrong fill. The active tab now fills itself (`data-active`).

## 1.0.0-beta.17

### Patch Changes

- e8a025e: `Tabs.List` keeps a swipe past its end inside the list, and fades the ends past which tabs hide with a new `scroll-fade-x` utility (CSS only, in browsers with scroll-driven animations). `Tabs.Indicator` slides in 180 ms on a stronger ease-out.

## 1.0.0-beta.16

### Minor Changes

- 016dae5: Add `Tabs` with `List`, `Tab`, `Indicator` and `Panel`: the indicator slides under the active tab in CSS, and the list scrolls sideways to keep the active tab in view.

### Patch Changes

- 0006bb2: Lower the minimum `@tabler/icons-react` (3.44) and `tailwind-merge` (3.6) versions back to what the components need, so apps that wait a day before installing a new release can install this one the day it ships.

## 1.0.0-beta.15

### Minor Changes

- 70c37db: Ship an agent skill in the package (`skills/pickle-ui-react/SKILL.md`, `skills/pickle-ui-react-native/SKILL.md`) that points coding agents at the README and component sources of the installed version.

### Patch Changes

- a857d6c: Build with TypeScript 7. The emitted types are equivalent; unions are now written in sorted order.
- b459168: Upgrade dependencies: Base UI 1.9 makes `Menu.Trigger` report `aria-expanded="true"` while its menu is open, and both packages move to tailwind-merge 3.7.
- Updated dependencies [a857d6c]
  - @pickle-ui/tokens@1.0.0-beta.8

## 1.0.0-beta.14

### Minor Changes

- 8db14f3: Add `Form.GroupField` and its `Item` part, so a field holding a list of rows, a stepper or buttons is named as a group by its label, and each row keeps its own label and id.

## 1.0.0-beta.13

### Minor Changes

- 8c3b47a: Add the `separator` prop to `XStack` and `YStack`. `true` renders a decorative `Separator` between each two children, vertical in an `XStack` and horizontal in a `YStack`; a function renders its own node there, given the separator's index and orientation.

## 1.0.0-beta.12

### Minor Changes

- ea12e72: Add the `ghost-destructive` and `secondary-destructive` `Button` variants: `ghost` and `secondary` in the destructive colours.

  **Breaking:** the `destructive-outline` `Button` variant is renamed `outline-destructive`, so each destructive variant follows its base (`data-variant` changes too).

## 1.0.0-beta.11

### Minor Changes

- 0c5768f: Add `Drawer`, a panel that slides in from the right, with a scrolling `Drawer.Panel` between its header and footer. It floats inset from the viewport's edges by default; `variant="attached"` and `variant="straight"` dock it to the edge.

### Patch Changes

- 0c5768f: `Form.Label` uses the default line height, like `Form.Description` and `Form.Error`, so a field's label, description and error are spaced the same.

## 1.0.0-beta.10

### Patch Changes

- fc212a8: A loading `Button` no longer announces « Loading »: its spinner is `aria-hidden`, since the button already reports it is busy through `disabled` and `aria-disabled`.

## 1.0.0-beta.9

### Patch Changes

- f3d2abe: Fix the findings of react-doctor 0.9: `useLazyRef` no longer writes to a ref while rendering, the hidden form input follows its control's size through `useSyncExternalStore` instead of an effect, and `Input`, `Checkbox` and `Card.Header` are split into smaller pieces with the same output.

## 1.0.0-beta.8

### Patch Changes

- 0dab42a: Move `createTheme` and `themeToCss` to `@pickle-ui/tokens/theme`, so both platforms derive a theme from the same brand color. `@pickle-ui/react/theme` still exports both, and `@pickle-ui/react-native/theme` now exports `createTheme`. Fix `createTheme`'s `fonts.heading`, which the `font-heading` utility ignored: it now reads `--font-heading` and falls back to `--font-sans`.
- Updated dependencies [8fddb92]
- Updated dependencies [0dab42a]
  - @pickle-ui/tokens@1.0.0-beta.7

## 1.0.0-beta.7

### Patch Changes

- 220989a: Add a `@pickle-ui/source` export condition that points at the TypeScript sources, and use relative imports inside `src`.

## 1.0.0-beta.6

### Patch Changes

- d6036be: Add `@pickle-ui/tokens/native.css` for React Native apps using Uniwind. The light and dark values are now Uniwind themes; `theme.css` imports them and keeps the `.dark` class working on the web. The `dark` variant in `@pickle-ui/react/base.css` now also matches the element that carries the `.dark` class.
- Updated dependencies [d6036be]
  - @pickle-ui/tokens@1.0.0-beta.6

## 1.0.0-beta.5

### Patch Changes

- 7dbfc2a: Publish the design tokens as `@pickle-ui/tokens`. `@pickle-ui/react` now installs it and its `theme.css` re-exports `@pickle-ui/tokens/theme.css`, so existing imports keep working.
- Updated dependencies [7dbfc2a]
  - @pickle-ui/tokens@1.0.0-beta.5
