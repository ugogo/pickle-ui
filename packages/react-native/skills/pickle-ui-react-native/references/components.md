# Exports

Each export is also available from its own subpath.

| Export          | Subpath                                   | Notes                                                                                                                                                                                                                                                                                                                                           |
| --------------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AlertDialog`   | `@pickle-ui/react-native/alert-dialog`    | Asks to confirm an action; `open` / `defaultOpen` / `onOpenChange`, `disablePointerDismissal` (a backdrop press leaves it open); parts: `AlertDialog.Trigger`, `AlertDialog.Content` (`size`: `sm`, `md`, `lg`; `portalProps`), `AlertDialog.Header`, `AlertDialog.Title`, `AlertDialog.Description`, `AlertDialog.Footer`, `AlertDialog.Close` |
| `Badge`         | `@pickle-ui/react-native/badge`           | `variant`: `default`, `secondary`, `outline`, `destructive`, `info`, `success`, `warning`, `error`; `size`: `sm`, `md`, `lg`                                                                                                                                                                                                                    |
| `BottomSheet`   | `@pickle-ui/react-native/bottom-sheet`    | The platform's bottom sheet through Expo UI, sized to its content; `open` / `defaultOpen` / `onOpenChange`; parts: `BottomSheet.Trigger`, `BottomSheet.Content` (`showCloseButton`, `closeLabel`), `BottomSheet.Header`, `BottomSheet.Title`, `BottomSheet.Description`, `BottomSheet.Panel`, `BottomSheet.Footer`, `BottomSheet.Close`         |
| `Button`        | `@pickle-ui/react-native/button`          | `variant`: `default`, `destructive`, `secondary`, `secondary-destructive`, `outline`, `outline-destructive`, `ghost`, `ghost-destructive`, `link`; `size`: `xs` … `xl`, `icon-xs` … `icon-xl`; `loading`                                                                                                                                        |
| `Card`          | `@pickle-ui/react-native/card`            | Parts: `Card.Header`, `Card.Title`, `Card.Description`, `Card.Action`, `Card.Content`, `Card.Footer`                                                                                                                                                                                                                                            |
| `Checkbox`      | `@pickle-ui/react-native/checkbox`        | `checked` / `defaultChecked` / `onCheckedChange`, `indeterminate`, `invalid`, `disabled`, `label`; `size`: `md`, `sm`; `classNames`: `field`, `indicator`, `label`                                                                                                                                                                              |
| `CheckboxCards` | `@pickle-ui/react-native/checkbox-cards`  | Several choices drawn as cards: `value` / `defaultValue` / `onValueChange` (an array of the checked cards' `value`), `disabled`, `invalid`; parts: `CheckboxCards.Item` (`value`, `invalid`, `disabled`; free children, text wrapped in its label), `CheckboxCards.Indicator`. Lay out like `RadioCards`                                        |
| `Dialog`        | `@pickle-ui/react-native/dialog`          | `open` / `defaultOpen` / `onOpenChange`; parts: `Dialog.Trigger`, `Dialog.Content` (`size`: `sm`, `md`, `lg`; `showCloseButton`, `closeLabel`, `portalProps`), `Dialog.Header`, `Dialog.Title`, `Dialog.Description`, `Dialog.Panel` (scrolls), `Dialog.Footer`, `Dialog.Close`                                                                 |
| `Flex`          | `@pickle-ui/react-native/flex`            | A row by default, like the web; `direction`, `wrap`, `align`, `justify`, `gap`, `gapX`, `gapY`                                                                                                                                                                                                                                                  |
| `Form`          | `@pickle-ui/react-native/form`            | React Hook Form bindings: `Form.Field` (`label`, `description`, `error`), `Form.Input`, `Form.Textarea`, `Form.InputGroup` (its `Input` is bound), `Form.Checkbox`, `Form.CheckboxCards`, `Form.RadioCards`, `Form.RadioGroup`, `Form.Button`, `Form.Label`, `Form.Description`, `Form.Error`                                                   |
| `Grid`          | `@pickle-ui/react-native/grid`            | Equal columns built from rows of cells (no CSS grid on native): `columns`, `rows`, `flow`, `gap`, `gapX`, `gapY`, `align`, `justify`, `placeContent`, `placeItems`; items can't stretch to their cell's height, give them `flex-1`                                                                                                              |
| `Input`         | `@pickle-ui/react-native/input`           | `size`: `sm`, `md`, `lg`, the `Button` heights; `invalid`, `disabled`, `unstyled`                                                                                                                                                                                                                                                               |
| `InputGroup`    | `@pickle-ui/react-native/input-group`     | Parts: `InputGroup.Input`, `InputGroup.Addon` (`align`: `inline-start`, `inline-end`, `block-start`, `block-end`), `InputGroup.Button`, `InputGroup.Text`                                                                                                                                                                                       |
| `Popover`       | `@pickle-ui/react-native/popover`         | Content next to its trigger; `open` / `defaultOpen` / `onOpenChange`; parts: `Popover.Trigger`, `Popover.Content` (`side`: `top`, `bottom`; `align`: `start`, `center`, `end`; `portalProps`), `Popover.Header`, `Popover.Title`, `Popover.Description`, `Popover.Close`                                                                        |
| `PortalHost`    | `@pickle-ui/react-native/portal-host`     | Where the overlays render: mount one at the root of the app, after its screens                                                                                                                                                                                                                                                                  |
| `RadioCards`    | `@pickle-ui/react-native/radio-cards`     | One choice drawn as cards: `value` / `defaultValue` / `onValueChange`, `disabled`, `invalid`; parts: `RadioCards.Item` (`value`, `invalid`, `disabled`; free children, text wrapped in its label), `RadioCards.Indicator`. No CSS grid: lay out with `flex-row flex-wrap` on the group and `basis-*` on the cards                               |
| `RadioGroup`    | `@pickle-ui/react-native/radio-group`     | `value` / `defaultValue` / `onValueChange`, `disabled`; parts: `RadioGroup.Item` (`value`, `label`, `invalid`, `disabled`, `size`: `md`, `sm`; `classNames`: `field`, `indicator`, `label`)                                                                                                                                                     |
| `Separator`     | `@pickle-ui/react-native/separator`       | `orientation`: `horizontal`, `vertical`; `role="separator"`, announced on the web only                                                                                                                                                                                                                                                          |
| `Spinner`       | `@pickle-ui/react-native/spinner`         | Announced as "Loading": `accessibilityLabel` renames it, `aria-hidden` makes it decorative; size it with `size-*` and color it with `text-*`                                                                                                                                                                                                    |
| `Tabs`          | `@pickle-ui/react-native/tabs`            | `value` / `defaultValue` / `onValueChange`; parts: `Tabs.List` (scrolls sideways), `Tabs.Tab` (`value`, `disabled`, `labelClassName`), `Tabs.Count` (`labelClassName`), `Tabs.Panel` (`value`)                                                                                                                                                  |
| `Text`          | `@pickle-ui/react-native/text`            | `variant`: `h1` … `h4`, `lead`, `body`, `small`, `code`; `tone`: `muted`, `primary`, `destructive`; `weight`: `normal`, `bold`; `truncate`                                                                                                                                                                                                      |
| `Textarea`      | `@pickle-ui/react-native/textarea`        | Grows with its content from three lines; `size`, `invalid`, `disabled`                                                                                                                                                                                                                                                                          |
| `XStack`        | `@pickle-ui/react-native/x-stack`         | `Flex` as a row; `separator`                                                                                                                                                                                                                                                                                                                    |
| `YStack`        | `@pickle-ui/react-native/y-stack`         | `Flex` as a column; `separator`                                                                                                                                                                                                                                                                                                                 |
| `createTheme`   | `@pickle-ui/react-native/theme`           | Derives a theme from a brand color, the same as on the web; apply it with `ScopedVariables`                                                                                                                                                                                                                                                     |
| `cn`            | `@pickle-ui/react-native/cn`              | Joins class names; later classes win, and `text-h1` … `text-caption` count as font sizes                                                                                                                                                                                                                                                        |
| `useColorToken` | `@pickle-ui/react-native/use-color-token` | Reads a token as a color string, for props that don't take a `className`                                                                                                                                                                                                                                                                        |

Every component takes the props of the React Native element it renders,
`className` included, and merges your `className` last. Where native differs
from the web:

- **`BottomSheet`** is the platform's sheet through
  [Expo UI](https://docs.expo.dev/versions/latest/sdk/ui/)'s `BottomSheet`
  (a peer dependency, included in Expo Go): the system draws its shape,
  grabber and backdrop, and sizes it, so it has no `variant` or `size`.
  It spans the screen's width, where the web's keeps 8px off the sides.
  `BottomSheet.Trigger` and `BottomSheet.Close` are `Button`s, so they take its
  `variant` and `size`.
- **Overlays** (`Dialog`, `AlertDialog`, `Popover`) are built on [`@rn-primitives`](https://rnprimitives.com)
  and render in a `PortalHost`: mount one at the root of the app, after its
  screens, or they don't show. Their `Trigger` and `Close` parts are
  `Button`s, so they take its `variant` and `size`. Dialogs fade in and out.
  A popover opens above or below its trigger only, needs its `Trigger` (there
  is no anchor prop), and fades in but closes at once: `@rn-primitives`
  unmounts it on close.
- **Overlay content leaves its tree.** It renders in the `PortalHost`, so
  context from above the overlay doesn't reach it: wrap `Form` or a
  `ScopedVariables` brand inside `X.Content`, not around the overlay. Inside a
  `BottomSheet`, overlays render in the sheet's own host.
- **A `ScrollView` of your own in an overlay** doesn't scroll on iOS while the
  popup holds the touch: give its content a `View` with
  `onStartShouldSetResponder={() => true}`. `Dialog.Panel` does this already.
- **Form fields** take `invalid` and `disabled` props where the web reads the
  `aria-invalid` and `disabled` attributes, and draw the web's focus ring
  while they have focus.
- **`Checkbox` and `RadioGroup.Item`** have one more slot. Text styles don't
  cascade on native, so `classNames.field` styles the row around the control
  and `classNames.label` only the label text.
- **`Form`** needs `react-hook-form` (a peer dependency). React Native has no
  `<form>`, so `Form` takes `onSubmit` and runs it through `handleSubmit` when
  `Form.Button` is pressed, or the return key in a `Form.Input`, like Enter on
  the web. Give `Form.Button` an `onPress` for another action. A `Form.Field`
  label names its control and focuses the field's first input when pressed.
- **`Button` and `Badge`** wrap text children in their label and render other
  children, such as icons, as they are. Icons don't inherit the label's color
  on native: pass it to the icon, for example with `useColorToken`. An
  icon-only button needs an `icon*` size and an `accessibilityLabel`.
- **Touch targets**: buttons keep the web's dimensions and text sizes
  (14px at `md`), and a `hitSlop` stretches each size to a
  44pt touch target, as the web's `pointer-coarse` hit area does.
- **`Text`** sizes come from the shared type scale (`--text-h1` … `--text-code`
  in `@pickle-ui/tokens/typography.css`); override them like any token.
  Headings (`h1` … `h4`) are announced as headers.
- **Fonts**: every component's text uses `--font-sans`, and `h1`, `h2` and
  `Card.Title` use `--font-heading`, like the web; `code` keeps the platform's
  monospace font.
