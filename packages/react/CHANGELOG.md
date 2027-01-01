# @pickle-ui/react

## 1.0.0-beta.30

### Patch Changes

- a16b364: The shipped source files have kebab-case names, like the subpaths: `src/components/form/checkbox-cards.stories.tsx`, not `CheckboxCards.stories.tsx`. Imports don't change.

## 1.0.0-beta.29

### Minor Changes

- 7d64a33: `Card.Title` is 16px instead of 20px. For another size, set a class: `<Card.Title className="text-xl">`
- f93aa22: Add `Toggle`, a button that stays pressed, `Toggle.Group`, toggles that share one value, and `Form.ToggleGroup`, which binds it to a form. `required` on the group keeps one on

### Patch Changes

- e27e55b: The `outline` and `outline-destructive` buttons and the `outline` badge are opaque in dark mode, as in light mode, so they stay readable over a picture. At rest they take the `popover` color, as in light mode
- Updated dependencies [7d64a33]
- Updated dependencies [e27e55b]
- Updated dependencies [f93aa22]
  - @pickle-ui/core@1.0.0-beta.14

## 1.0.0-beta.28

### Minor Changes

- 054cf32: Breaking: `Button` no longer has the `xl` and `icon-xl` sizes. Use `lg` and `icon-lg`, which are now 40px, as `xl` was
- 054cf32: Buttons, fields and tabs are 4px taller: `sm` is 32px, `md` 36px and `lg` 40px, icon buttons included. `xs` buttons stay 24px
- da13e19: `Menu.RadioGroup` is typed by its value: `onValueChange` hands back the type `value` holds. On the web, it needs Base UI 1.10

### Patch Changes

- 054cf32: Fields use 16px text on iPhones, so iOS Safari no longer zooms into them on focus. The `--text-field` token holds the size. You can drop `maximum-scale=1` from your viewport meta tag
- da13e19: `Tabs.List` no longer scrolls too far when it first shows: it stops once the selected tab is in view (Base UI 1.10)
- Updated dependencies [054cf32]
- Updated dependencies [054cf32]
  - @pickle-ui/core@1.0.0-beta.13

## 1.0.0-beta.27

### Minor Changes

- 12839d8: **Breaking:** A loading `Button` keeps its focus and has `aria-busy`. It ignores clicks and still blocks its form, but no longer matches `:disabled`: style it through `data-loading`.
- 12839d8: **Breaking:** `Group.Separator` has the `data-slot` `group-separator`, not `separator`, and lies across its group without an `orientation`: a vertical group draws horizontal separators.
- 12839d8: `Menu.LinkItem`: a link to a page with the look of an item. Give it an `href`, or a router's link in `render`.
- 12839d8: **Breaking:** `Badge` loses its `destructive` variant. Use `error`.
- 12839d8: **Breaking:** `ColorPicker` reports the alpha of a translucent color in the `hex` format too: `onValueChange` gets `#3b82f680`, not `#3b82f6`. The hex field keeps the alpha typed or pasted in it. For an opaque color only, leave `ColorPicker.AlphaSlider` out and set `withoutAlpha` on `ColorPicker.Input`.
- 12839d8: `ColorPicker.Input` takes `fieldLabels` and `Toast.Provider` takes `viewportLabel`, to translate the last built-in names.
- 12839d8: **Breaking:** the title and the description of `Alert` and `Toast` no longer carry `data-variant="body"` and `data-tone="muted"`: they style themselves, as `Dialog`'s do. Target them with their `data-slot`.
- 12839d8: `Alert` places its action by its own width, not the window's: under the text in a narrow alert, beside it once its content is 24rem wide.
  
  **Breaking:** the grid moved from the root to a `data-slot="alert-content"` element inside it. The icon and the action hold the space beside the text: to change it, pass a margin to them, such as `me-4` to `Alert.Icon`. In a parent that shrinks to its content, give `Alert` a width.
- 12839d8: `Avatar` takes a `size`: `sm`, `md` (the default, 32px as before) or `lg`. The ring of `Avatar.Group` reads `--avatar-group-ring`, for a group on another surface than the page.
- 15c6585: - **Breaking:** Remove `--chart-1` … `--chart-5` and their utilities (`bg-chart-1`, …). No component used them. If your app does, declare them in your own stylesheet.
- 12839d8: `Autocomplete.Input` takes `size="sm"`, 28px like `Input`.
- 12839d8: **Breaking:** the `Form` controls reject the `value` and `checked` props they ignored (`Form.Checkbox` and `Form.Switch` keep `value`, which they submit). Use `defaultValues` and `form.setValue`.
- 12839d8: Screen readers announce the errors of `Form.Field` and `Form.Fieldset` as they appear, and a fieldset's error opens and closes like a field's.
  
  **Breaking:** `Form.Fieldset` is a flex column. Add `grid` beside a `grid-cols-*` of your own.
- 12839d8: `Select.Trigger` takes a `size`, `sm`, `md` or `lg`, with the heights and padding of `Input`.
- 12839d8: `InputGroup.Button` renders `data-align` and `Select.Content` renders `data-position`, for your CSS.
- 12839d8: **Breaking:** `InputGroup.Addon` sits before or after the input only: `align` no longer takes `block-start` or `block-end`.
- 12839d8: **Breaking:** `InputGroup.Textarea` and `Form.InputGroup.Textarea` are gone.
- 65def33: Every disabled part fades to the same `--opacity-disabled`, 60%, which an app can change. Most faded to 64%, and some, such as `Menu` rows, to 50%.
- 65def33: **Breaking:** Each step of the radius scale has a value of its own, from `--radius-xs` (4px) to `--radius-2xl` (18px). `--radius` and the `radius` option of `createTheme` are gone: set the steps you need, such as `--radius-lg: 0.75rem`. By default every corner looks the same, and `rounded-xs`, which `Checkbox` uses, is 4px instead of Tailwind's 2px.
- 12839d8: A `BottomSheet` steps back when another sheet or a `Drawer` opens over it, as `Drawer` does.
- 12839d8: **Breaking:** `Textarea` loses `unstyled`. For a text area in a frame of your own, use a plain `<textarea>`.
- 15c6585: - **Breaking:** `themeToCss` always writes `:root` and `.dark` rules: its `lightSelector` and `darkSelector` options are gone, and so is the `ThemeCssOptions` type. To theme one part of a page, pass `theme.light` or `theme.dark` as the `style` of a wrapper.
  - Without a font of its own, an app now gets Tailwind's complete system font stacks, as the README says, instead of a shorter list.
- 96666c9: Add `Badge.Icon`, with the same API as `@pickle-ui/react-native`: `<Badge.Icon icon={IconCheck} />`. `Badge` takes the styles both packages share from `@pickle-ui/core`.
  
  - **Breaking:** `Badge` no longer styles a plain SVG inside it. Replace `<IconCheck />` with `<Badge.Icon icon={IconCheck} />`. In a Server Component, where `icon` can't be passed, set the classes yourself: `size-3 opacity-80`.
  - **Breaking:** `badgeVariants` is gone. Render the element through the component instead: `<Badge render={<a href="/inbox" />} variant="outline">`.
  - **Breaking:** a `Badge` rendered as a link or a button no longer has a pointer cursor, a disabled look or a 44px touch area of its own. Use a `Button` for an action, or add the classes yourself.
- 6c1983b: Add `Button.Icon`, `Menu.Icon` and `InputGroup.Icon`, with the same API as `@pickle-ui/react-native`: `<Button.Icon icon={IconPlus} />`. `Button` takes the styles both packages share from `@pickle-ui/core`.
  
  - **Breaking:** `Button`, `Menu` rows, `InputGroup.Addon` and `InputGroup.Text` no longer style a plain SVG inside them. Replace `<IconPlus />` with the component's `Icon` part. In a Server Component, where `icon` can't be passed, and for a `Spinner` in an addon, set the classes yourself: `size-4 opacity-80`.
  - **Breaking:** `buttonVariants` is gone. Render the element through the component instead: `<Button render={<a href="/docs" />} variant="outline">`.
  - A `Button` pressed without a hover, by touch or keyboard, now fills like a hovered one.
  - A `Button` icon sits 2px further from the label, on the button's own gap. The swatch of `ColorPicker.Trigger` sits 2px closer to the edge.
  - The loading spinner of an `outline-destructive` `Button` takes the label's color, like the other variants'.
  - An icon in an `InputGroup.Addon` sits 2px further from the edge and from the text. Beside a button, it is dimmed like the other addon icons.
  - An icon in an `InputGroup.Button` takes the button's icon size: 14px at the default `icon-xs`, not 16px.
  - `ColorPicker.EyeDropper` is square, like the other buttons that hold only an icon.
- d872884: `Card` takes the styles both packages share from `@pickle-ui/core`, and looks the same as on React Native.
  
  - **Breaking:** `Card` spaces its parts with `gap-4` and `py-6`, not with a padding on each part. The gap between a header and a footer without content goes from 54px to 16px. Beside a `border-b` on `Card.Header` or a `border-t` on `Card.Footer`, add the padding yourself: `border-b pb-4`, `border-t pt-4`.
  - **Breaking:** the `--card-inner`, `--card-top` and `--card-bottom` variables are gone.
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
  
  - `Card.Title` takes the line height of `Text`'s `h3`, 28px instead of 20px, and always the `card-foreground` color.
  - `Card` no longer draws the 1px highlight inside its border.
- 65def33: **Breaking:** every inner part is styled through `classNames`. On `ScrollArea`, `contentClassName` and `viewportClassName` become `classNames={{ content, viewport }}`. On `Table`, `containerClassName` becomes `classNames={{ container }}`.
- 12839d8: **Breaking:** `data-slot` values follow `<component>-<part>` everywhere:
  
  - `RadioGroup`: `radio`, `radio-indicator` and `radio-label` are `radio-group-item`, `radio-group-indicator` and `radio-group-label`.
  - `RadioCards` and `CheckboxCards`: `radio-card` and `checkbox-card` are `radio-cards-item` and `checkbox-cards-item`, and their `-indicator` follows.
  - `Form`: `field`, `field-label`, `field-description`, `field-error` and `fieldset*` are `form-field`, `form-label`, `form-description`, `form-error` and `form-fieldset*`.
  - `InputGroup.Button` and `.Input` render `input-group-button` and `input-group-input`, no longer `button` and `input`.
- 7a37fa6: The components that also exist on React Native take the styles both packages share from `@pickle-ui/core`. They look the same, except:
  
  - Rows of `Menu`, `Select` and `Autocomplete`, and the items of `RadioCards` and `CheckboxCards`, fill while pressed, on touch screens too.
  - A checked item that is invalid keeps its error border in light mode, in `RadioGroup`, `RadioCards` and `CheckboxCards`.
  - `Autocomplete.Empty` has 12px of side padding, so a long message no longer touches the edges.
  - **Breaking:** rows of `Menu`, `Select` and `Autocomplete` set `text-popover-foreground` themselves, and the items of `RadioCards` and `CheckboxCards` set `text-foreground`. A text color set on the popup or the group no longer reaches them: set it on each item. The titles of `Dialog`, `AlertDialog`, `Drawer`, `BottomSheet` and `Popover` set `text-popover-foreground` too.
  - **Breaking:** `Dialog`, `Drawer`, `Menu`, `Select`, `RadioCards` and `CheckboxCards` are client components. A Server Component can no longer render their parts, such as `Dialog.Content`.
  - **Breaking:** `RadioCards.Indicator` draws its dot as an element and takes no `children`, like `CheckboxCards.Indicator`.
  - Right to left, the close button of `Drawer` and `BottomSheet` sits at the end of the header, on the left, as in `Dialog`.
  - Beside an inline addon, the text of a `lg` `InputGroup.Input` starts 2px further from it. A height or padding class on `InputGroup.Input` now applies.
  - **Breaking:** `InputGroup` no longer sizes an `<Input unstyled>` inside it: use `InputGroup.Input`.
  - **Breaking:** `Input` and `InputGroup.Input` no longer take a number as `size`. Set the width in `className`, such as `w-20`.
  - **Breaking:** `InputGroup.Addon` keeps one padding whatever is in it. Use `InputGroup.Button` for a button at an edge: a `Button` in an `Addon` no longer moves closer to it. For a badge or a `kbd`, set the padding in `className`, such as `pe-1.5`.
  - **Breaking:** the parts of `InputGroup` show in the order they are written, whatever their `align`. Move a leading `InputGroup.Addon` before the input.
  - **Breaking:** `InputGroup` draws no line between two inputs. Add `border-s` to the second.
  - **Breaking:** `InputGroup.Button` takes `align` `inline-start` or `inline-end` only, and no longer renders an addon around it.
  - Beside a `sm` control, every addon sits 2px further from the edge, as in the other sizes.
  - `Popover.Title` no longer has a `data-variant` attribute: target its `data-slot`.
  - A plain size class on `Separator`, such as `h-0.5` or `w-24`, replaces its own size.
  - **Breaking:** a vertical `Separator` always stretches. One with its own height, such as `h-4`, needs `self-center` too, as on React Native.
  - A `Dialog` or `AlertDialog` taller than the window scrolls inside itself. Without a `Dialog.Panel`, it used to scroll as a whole, past the edges of the window.
  - At a lower snap point, a `BottomSheet` without a footer keeps a focused field on screen. A short one with a footer keeps its height.
- 19e7a52: `Tabs` gets visible feedback and a cleaner switch.
  
  - A tab darkens on hover, with a fade, and on press. It used `accent`, which is the tab's own color in the default theme.
  - The selected fill switches at once. It faded, so switching fast left two tabs looking selected.
  - The digits of `Tabs.Count` sit closer together.
  - **Breaking:** a plain `bg-*` or `text-*` class on `Tabs.Tab` now restyles the selected tab too, as on React Native. To keep the selected look, add `data-active:bg-primary data-active:text-primary-foreground`.

### Patch Changes

- 12839d8: A `link` button underlines while pressed, so a tap shows on touch screens.
- 12839d8: A loading `Button` hides a badge, or any other child with a color of its own, under its spinner.
- 12839d8: `outline` and `outline-destructive` buttons stay opaque on hover and press in light themes, on a colored surface too.
- 12839d8: `secondary` and `secondary-destructive` buttons get darker on hover and press, where they faded before.
- 12839d8: `Group.Separator` turns red beside an invalid field, and no longer lights up when a button inside the field is focused.
- 12839d8: `Group.Text` takes the height of a taller field or button beside it.
- 12839d8: A long label no longer squashes a `Menu.Shortcut` over two lines.
- 12839d8: `Tabs.List` no longer fades its first tab when the list is at its start, in minified CSS.
- 12839d8: A `Badge` in a flex column is as wide as its text. It stretched across the column.
- 12839d8: The check and the minus of `Checkbox` and `CheckboxCards.Indicator` are as heavy as on React Native.
- 12839d8: The fill of a checked invalid `Checkbox` follows the corners of its border, with no gap.
- 12839d8: `RadioCards` and `CheckboxCards` no longer take taps from below the card on touch screens.
- 12839d8: A checked invalid `Checkbox` keeps its destructive border, now as strong as the one of `RadioGroup`.
- 12839d8: In a short window the popover of `ColorPicker` scrolls, where its area shrank to a line.
- 12839d8: The area of `ColorPicker` takes Home, End, Page Up and Page Down, keeps the focus after a click so the arrow keys go on from there, and ignores the right button.
- 12839d8: The popup of `ColorPicker` is named "Color picker". Give `ColorPicker.Content` an `aria-label` to change it.
- 12839d8: `ColorPicker.Content` shrinks on a screen narrower than 340px, in its popover and `inline`.
- 12839d8: A `Checkbox` or a `RadioGroup.Item` sits on the first line of a label that wraps, and an unchecked radio has the shadow of an unchecked checkbox.
- 12839d8: A checked invalid card has a border twice as thick in `RadioCards` and `CheckboxCards`, and the error border keeps its full color in dark mode there and in `RadioGroup`.
- 12839d8: An `indeterminate` `CheckboxCards.Item` has a dashed border, so it shows without a `CheckboxCards.Indicator`.
- 12839d8: The thumb of a `Switch` without a `label` stretches on press too, and the thumbs of `Slider` take a 44px touch.
- 12839d8: Read-only `Checkbox`, `RadioGroup`, `Switch`, `RadioCards`, `CheckboxCards` and `ColorPicker.Area` no longer look clickable, a bare `Switch` has a pointer cursor, and the label, value and marks of a disabled `Slider` fade with it.
- 12839d8: The thumbs of a range `Slider` named by a `Slider.Label`, an `aria-labelledby` or its field's label each get a name of their own: "Price minimum", "Price maximum".
- 12839d8: `Switch` draws a destructive border when `aria-invalid` is set, on and off.
- 12839d8: `Checkbox`, `Switch` and `RadioGroup.Item` reach a 44px hit area on touch screens, or half the gap to the next row inside a group.
- 001ee11: Announce `ColorPicker.Area` as a "2D color area". Replace the text with `aria-roledescription`.
- 12839d8: The action of an `Alert` without a description, and the buttons of a `Toast`, center on the title. On a phone, a `Toast` keeps the same gap on both sides of the window.
- 12839d8: The icon of a large `Badge` is 14px instead of 12px. On the web, a `Badge` or a `Card` that `render` makes a link or a button reacts to the pointer.
- 12839d8: A `Badge` longer than its container is cut with an ellipsis. On the web it overflowed, and on React Native it wrapped onto a second line, cut in half. On the web, its text now sits in a `data-slot="badge-text"` element.
- 12839d8: The `code` variant of `Text` takes its corners from the radius scale (`--radius-xs`), so an app's scale reaches it.
- 12839d8: The track of `Progress` has an outline in the `--control` color. The thumb of `ScrollArea` stands out from the page, and darkens under the pointer. Under reduced motion, an indeterminate `Progress` pulses a short bar in the middle instead of a full one, which read as done.
- 12839d8: The icons of `Alert` and `Toast` take the darker `--*-subtle-foreground` of their status. Success and warning icons were at 2:1 in light.
- 12839d8: The caption of a `Table` starts at the edge of its first column, instead of the middle of a table that can be wider than the window.
- 12839d8: The hover fill of a `Table` row is visible, and leaves the header and footer rows alone.
- 12839d8: A `Toast` stays clear of a phone's notch and home indicator, and pulses when it is updated, as when a promise settles.
- 12839d8: A new `--control` token outlines an unchecked `Checkbox` and `RadioGroup.Item`, and fills the track of `Switch` and `Slider`, at 3:1. They used `--input`, which barely showed.
- 12839d8: `--destructive` is red-600 in both themes, so white text on it reaches 4.5:1 on buttons.
- 12839d8: Destructive text (`Text`'s `tone="destructive"`, form errors, destructive menu items) uses `--destructive-subtle-foreground`, which reaches 4.5:1. `--destructive` stays for fills, icons and borders.
- 12839d8: In light mode, `Dialog` and `AlertDialog` have a darker border, which stands out from the backdrop.
- 12839d8: The popup of `Dialog` and `AlertDialog` has the same border and shadow as on React Native: it loses its inner shadow, and its border no longer lets the backdrop through.
- 12839d8: `Dialog` and `AlertDialog` look the same at every width: the title and the description start at the edge on phones too, and the buttons of a footer, in `Drawer` and `BottomSheet` too, sit in a row that wraps.
- 12839d8: The theming guide of the agent skill names the slots the option cards and `RadioGroup.Item` render.
- 12839d8: `InputGroup` cuts a long addon short instead of pushing it out of the frame, and its input keeps room to type in.
- 12839d8: `Autocomplete.Input` hides its clear button while it is disabled or read-only.
- 12839d8: A disabled button in a disabled `InputGroup` no longer fades twice. On React Native, the group's outline follows its inputs only, not its buttons.
- 12839d8: Placeholders use the full muted color, so they pass the 4.5:1 contrast ratio.
- 12839d8: `Select.Trigger` lines its text up with the other fields, and keeps its red border while an invalid select is open.
- 12839d8: `Select.Content` stays inside the screen: a long label wraps instead of making the page scroll.
- 12839d8: A `Menu` item cuts a long label to one line with an ellipsis, rather than wrap it.
- 12839d8: In dark mode, muted text is lighter, so it reaches 4.5:1 on popups, cards and tinted alerts.
- 12839d8: A `Drawer` without a `Panel` scrolls when its content is taller than the screen.
- 12839d8: A `Drawer` opened over another one leaves the first in view behind it, smaller and darker.
- 12839d8: The keyboard can scroll a `Dialog`, `Drawer` or `BottomSheet` `Panel` that holds only text, in Safari too.
- 12839d8: `Popover.Description` and `Tooltip.Content` break a word longer than the popup, and a tooltip never gets wider than the screen.
- 12839d8: `BottomSheet` stops at 672px wide on a large screen (`max-w-none` on its `Content` undoes it), and its grab bar shows in dark mode.
- 12839d8: Text beside an icon in an `InputGroup.Addon` or an `InputGroup.Text` is cut short too. The text sits in a `data-slot="input-group-label"` element.
- 12839d8: A `Button` trims its padding beside an icon that comes in a fragment.
- 12839d8: A destructive `Button` darkens under the pointer and on press, in light mode too, so its label stays readable.
- 12839d8: A `Dialog` or an `AlertDialog` that scrolls whole opens at its top. It opened scrolled down to its first button.
- 12839d8: A `gap-*` passed to `Form.Fieldset` applies when it holds fields too.
- 12839d8: An `Autocomplete.Input` in a `Group` joins its neighbors, as `Input` does.
- 12839d8: The first and last `Slider.Marks` sit under the thumb's ends. They were 1px off.
- 12839d8: A `Form.Fieldset` or a `Form.Field` without a `name` follows its form: it stayed disabled once the form was enabled again.
- 12839d8: A text color passed to `Alert.Icon` applies.
- 12839d8: `--info` is blue-600 and `--success-foreground` is emerald-950, so text on both fills reaches 4.5:1.
- 65def33: The text of a `lg` `Textarea` starts 2px further from the edge, level with an `Input`.
- 12839d8: `createTheme` lightens the dark `--ring` of a dark brand color until the focus outline reaches 3:1.
- 391d65e: A shadow set through `className` on an outline `Button` (`shadow-md`) shows at full strength. It took the faint color of the button's own.
- 001ee11: Finish the move to the shared motion rules: `Progress` slides its bar instead of animating its width, `Switch` no longer slides or stretches when the system asks for less motion, and `Form.Error` reads the duration tokens.
- d872884: A truncated `Text`, `Card.Title`, `Card.Description` or `Alert.Description` no longer widens the grid, row or column it sits in. It is now clamped to one line instead of kept on one with `white-space: nowrap`. Inline text, such as `small` and `code`, works as before.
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

## 1.0.0-beta.26

### Minor Changes

- 8d48563: `base.css` and `styles.css` no longer bring `tw-animate-css`, nor the `data-open` variant, which Tailwind has built in. If your app uses `animate-in` and similar classes, install and import `tw-animate-css` itself.
  
  `data-closed`, `data-checked` and `data-unchecked` no longer match a `data-state` attribute. No component here sets one: this only affects your own markup, such as components copied from an older shadcn/ui.
- 8d48563: - React 19 is now the minimum. React 18 never worked fully: it drops the refs that components take as plain props.
  - The package no longer ships its test setup file.
  - The agent skill's guides cover overlays in dark mode, `text-caption` in a `tailwind-merge` config, labels outside a `Form` and `disablePointerDismissal` on `AlertDialog`.
- 8d48563: Form controls keep the props you pass them, and show every error.
  
  - `Form.Input`, `Form.Textarea` and their `Form.InputGroup` versions run your `onChange` and `onBlur`, and fill your `ref`.
  - `Form.Checkbox`, `Form.Switch`, `Form.RadioGroup`, `Form.RadioCards`, `Form.Select` and `Form.Autocomplete` fill your `inputRef`.
  - `disabled` works on `Form.Select.Trigger` and `Form.Autocomplete.Input`.
  - `Form.Select`, `Form.RadioGroup` and `Form.RadioCards` show a value set after they render in a form without default values.
  - `Form.Fieldset` shows the error of an array whose rows are registered.
  - An `error` of `false` or `''` no longer hides the form's own message.
  - The items of a `Form` group outside a `Form.Field` turn invalid with it.
  - `CheckboxCards.Indicator` draws a minus on an indeterminate card. Its type no longer accepts `children`, which it ignored.
  - `CheckboxCards` and `RadioCards` parts work from React Server Components.
- 8d48563: Fix the form inputs. What changes for an app:
  
  - `InputGroup.Button` puts its `className` on the button, not on the addon around it.
  - `ColorPicker` with a `name` submits an 8-digit hex when the color is not opaque: `#ff000080`.
  - `ColorPicker.Input` puts its `id`, `aria-label` and `aria-labelledby` on the group of fields, no longer on every field. The hex field still gets them when it is alone.
  - `ColorPicker.HueSlider` and `AlphaSlider` follow their own `disabled` and call `onValueChange`. Their types drop the props they ignored: `defaultValue`, `indicator`, `max`, `min`, `step`, `trackStyle` and `value`.
  - `ColorPicker.HueSlider` and `AlphaSlider` draw their track from the right in right-to-left layouts, as their thumb moves.
  - `ColorPicker` keeps the hue of a grey, and the saturation of white and black, in its HSL fields. The `hsl()` text of a grey holds that hue.
  - `ColorPicker.EyeDropper` has a default name, runs your `onClick`, follows `variant`, hydrates without a mismatch and stays quiet when the user cancels.
  - `ColorPicker.Swatch` keeps your `style`, and an inline `ColorPicker.Content` no longer writes popover props to the DOM.
  - `Select.Item` puts an icon on the same row as its label, in the list and in the trigger.
  - `Select`'s parts and a `Slider` with an `aria-label` render from Server Components.
  - `Slider.Marks` takes the props of a `div` and handles a fractional `step`: no `0.30000000000000004`, no missing last tick.
  - `InputGroup.Addon` runs your `onMouseDown` along with its own, and follows a `sm` control wherever it sits in the group.
  - New slots: `color-picker`, `color-picker-input` (was `input-group`), `input-group-text` and `slider-marks`.

### Patch Changes

- a9fc1ea: Add `motion.css`: the durations (`--duration-short`, `--duration-normal`, `--duration-long`), the `--ease-out-strong` curve and `--scale-enter` that the transitions of both component packages now share. A `transition-*` utility without a duration uses `--duration-normal`. Dialogs grow from 96%, as popups do, instead of 95%. Checkboxes, radios, option cards and `Switch` ease with `--ease-out-strong`, and a radio's dot grows from half its size instead of from nothing. On React Native, dialogs keep their fade when the system asks for less motion, as on the web.
- 8d48563: Drop the manifest fields that `exports` already covers: the `import` conditions, and the top-level `style` (with `main` and `types` in `@pickle-ui/tokens`).
- 6d3f1c5: `Popover.Title` uses weight 500, like the other overlay titles.
- 8d48563: `Select.Content` sits `sideOffset` away from its trigger, 4px closer than before.
- 8d48563: Fix the web components. What changes for an app:
  
  - Every part built on Base UI applies a `className` function. `cn` takes one too, and then returns a function.
  - A disabled or loading `Button` rendered as another element runs no `onClick`.
  - `Card.Title` follows `truncate` and `weight`, `Alert.Title` follows `weight`, and `Alert.Description` cuts with an ellipsis.
  - `Text` with `truncate` cuts the `small` and `code` variants, and any `span`, at the width of a block parent.
  - A `Card` inside a `Card` keeps its own padding.
  - `Drawer` opens on the edge `side` names in right-to-left pages.
  - `BottomSheet` scrolls to the end of its panel when its top snap point is below 1, and scrolls with a `null` snap point.
  - `Group.Separator` moves onto the focused field in vertical and right-to-left groups.
  - `Tabs.List` shows the start of a tab wider than itself in right-to-left pages.
  - `Tooltip`'s arrow sits on the edge for `side="inline-start"` and `side="inline-end"`.
  - F6 outlines the front toast, and the highlighted row of a menu or list has an outline in forced-colors mode.
  - With reduced motion, a dialog no longer shrinks when another opens on top.
  - `Menu` mutes every icon without a `text-*` class of its own, such as `IconTextColor`.
  - `code`, `kbd`, `samp` and `pre` stay monospace in an app that sets no `--font-mono`, and the focus outline follows `--duration-normal`.
- Updated dependencies [a9fc1ea]
- Updated dependencies [8d48563]
- Updated dependencies [8d48563]
  - @pickle-ui/tokens@1.0.0-beta.11

## 1.0.0-beta.25

### Minor Changes

- 2753e4d: `RadioGroup` and `RadioCards` are typed by their value: `onValueChange` hands back the type `value` holds, and on the web a `null` value checks no radio.

## 1.0.0-beta.24

### Minor Changes

- 185aa59: Add `Tabs.Count`, a number beside a tab's label. React Native gets `Tabs`, with the web's parts.

### Patch Changes

- f4955d9: `Form.Field`'s error message fades in and out as its space opens and closes, so the fields below slide instead of jumping, in browsers with `interpolate-size` and unless the user reduces motion. `Form.Field` is now a flex column instead of a grid.
- f4955d9: Popups (`Menu`, `Popover`, `Select`, `Autocomplete`, `Tooltip`) and dialogs (`Dialog`, `AlertDialog`) open and close with transitions on a strong ease-out curve, so closing one while it opens turns it back from where it is, and they close faster than they open. Popups no longer slide, and skip their animation when Base UI marks it instant (a tooltip right after another, a menu closed from the keyboard). `Button` and `Tabs` press on the same curve.
- 4d37821: Set the titles of `Dialog`, `AlertDialog`, `Drawer` and `BottomSheet` in medium weight (500) instead of semibold.
- f4955d9: Buttons, tabs, select triggers, option cards and badges rendered as a link or a button fire a tap without the double-tap delay, and a long press no longer selects their label. Scrollbars and native controls follow the `.dark` class through `color-scheme`.
- 983139b: Keyboard focus looks the same on every component: a 2px outline around its edge, red when the part is invalid. It grows out from the edge in 150ms, unless the user reduces motion, and leaves at once. It replaces the offset ring of buttons and checkboxes, the soft halo of text fields and the hover halo the `Slider` thumb showed on focus, and stays visible in forced-colors mode. `base.css` draws it on every `:focus-visible`, so an app's own focusable elements get it too. Invalid checkboxes, radios and cards no longer show a red halo at rest, only a red border.
- f4955d9: `Text` and the titles and descriptions built on it break a word longer than the line, such as an email, instead of overflowing.
- Updated dependencies [185aa59]
- Updated dependencies [983139b]
  - @pickle-ui/tokens@1.0.0-beta.10

## 1.0.0-beta.23

### Minor Changes

- da5fbf8: Add `RadioCards` and `CheckboxCards`, radio and checkbox groups drawn as cards, with `Item` and `Indicator`, and their `Form.RadioCards` and `Form.CheckboxCards` bindings.

## 1.0.0-beta.22

### Patch Changes

- cad2775: Keep `cn` and `tv` merging as before with tailwind-merge 3.7.3: `truncate` still drops `text-pretty` and `text-balance`, and a font size keeps an earlier `leading-*`.

## 1.0.0-beta.21

### Minor Changes

- 85ff172: Align the display components with coss ui.
  
  - **Breaking:** remove the `expired`, `failed`, `inProgress`, `inReview`, `pending` and `submitted` Badge variants. Use `secondary`, `error`, `info`, `warning`, `warning` and `info`.
  - **Breaking:** remove `indicatorClassName` from `Progress.Indicator`. Use `className`.
  - **Breaking:** `Table.Cell` and `Table.Head` keep their text on one line, and the table scrolls. Add `whitespace-normal` to a cell whose text should wrap.
  - `Badge`, `Card`, `Card.Title` and `Card.Description` take `render`.
  - A disabled `Button` passes `disabled` to the component it renders, such as `Dialog.Trigger`. A disabled `Button` rendered as a link is dimmed and leaves the tab order.
  - A disabled tab is dimmed.
  - `ScrollArea` keeps long text inside a vertical area, shows a focus ring on its viewport and puts its bar on the left in RTL.
  - `Avatar.Fallback` takes the avatar's shape, and an `Avatar.Image` with `keepMounted` covers the fallback. `Avatar.Group` stacks its avatars with CSS, inside its own stacking context.
  - `Alert.Action` sits below the text on phones.
  - `Progress` with `value={null}` sweeps a short bar instead of filling the track.
  - `Progress.Value` and `Table.Head` align to the start side in RTL.
- 85ff172: Align the form components with coss ui.
  
  - Add `CheckboxGroup` and `Form.CheckboxGroup`: checkboxes that share one array value, with an optional select-all `Checkbox parent` and `allValues`.
  - `Switch` takes no `label` when `aria-label` names it, as in a table row. Its thumb moves the right way in right-to-left layouts.
  - **Breaking:** `Form.Field` shows its description and its error together, the error last. The error used to replace the description.
  - **Breaking:** `Textarea` renders through Base UI's `Field.Control`: in a field, it is described by the field's messages and disabled with it.
  - `Form.Field` marks its control invalid from the `error` prop, and the radios of a `Form.RadioGroup` from the field's error.
  - A labelled `Checkbox` or `Switch` in a labelled `Form.Field` is named by its own label.
  - `useForm({ disabled: true })` disables `Form.Checkbox`, `Form.Switch`, `Form.RadioGroup`, `Form.Select` and `Form.Autocomplete`, and a disabled `Form.Fieldset` disables the fields in it.
- 85ff172: Align the overlays with coss ui.
  
  - **Breaking:** remove `Popover.Anchor` and `PopoverAnchorProps`, which did nothing. Pass `anchor` to `Popover.Content` instead.
  - **Breaking:** `Menu.SubContent` opens on the `inline-end` side, so submenus open to the left in RTL. Pass `side="right"` for the old placement.
  - `Popover.Title` and `Popover.Description` name and describe the popover. Add `Popover.Close`. Tall popover content scrolls, and `Popover.Content` takes `alignOffset`.
  - Every overlay's `Content`, and Toast's provider, take `portalProps`. `Popover`, `Menu` and `Tooltip` `Content` take `anchor`.
  - Add `Dialog.Panel`, which scrolls between the header and the footer. A long dialog title wraps before the close button. A dialog fades back while another one is open on top of it.
  - `Drawer` takes `side="left"`.
  - `BottomSheet.Footer` stays at the bottom of the screen at a lower snap point.
  - Toasts sit above dialogs. Dialogs and toasts only fade when the system asks for reduced motion.
  - Changing `AlertDialog`'s `disablePointerDismissal` while it is open keeps its content.
  - Backdrops cover the screen in iOS 26 Safari once `body` is `relative`, as the README shows.
  - Menu and Select items, shortcuts and submenu chevrons use logical sides, so they mirror in RTL.
- 85ff172: Align the text fields with coss ui.
  
  - **Breaking:** `Select.Trigger` fills its container, like `Input`, and a long value ends with an ellipsis. Add a width class (`w-fit`, `w-44`) for the old size.
  - `Select` takes a type argument for its value (`<Select<Role>>`) and passes it to `onValueChange`, as does `Form.Select`. `Select.Content` takes `alignOffset`.
  - `Select`'s scroll arrows show in the default position too: the list scrolls, not the popup.
  - `InputGroup` takes its height from its control, so `size` on `InputGroup.Input` sizes the group. `InputGroup.Addon` with `align="block-start"` or `"block-end"` sits above or below the control.
  - Add `InputGroup.Textarea`, and `unstyled` on `Textarea`, for a message box with buttons below the text.
  - A press in a menu or popover opened from an `InputGroup.Addon` no longer moves the focus to the input.
  - `ColorPicker.Input`'s channels are Base UI number fields: one can be emptied while typing, and a number past the channel's range becomes its limit. The hex field keeps the text being typed.
  - `ColorPicker.Area` moves with the arrow keys, ten steps with Shift. `Area`, `HueSlider`, `AlphaSlider` and `FormatSelect` have English names that `aria-label` replaces.
  - A file `Input` centers its text. Select's trigger and Autocomplete's clear button reach 44px on touch screens.
- 1bd38c2: Add `Form.Fieldset`: several fields or controls under one `legend`, with an optional `description`, `disabled`, and the error of a `name`. A `Form.Field` now holds one value and one control, as in Base UI.
  
  - Each `RadioGroup.Item` in a field gets an id of its own, so a `<label htmlFor>` can point to it.
  - An `id` set on a field's control is kept, and the field's label follows it. Set it on `Form.Autocomplete`, not on its `Input`.
  - A `RadioGroup` with an `aria-label` keeps that name inside a labelled field or a fieldset.
  
  **Breaking:**
  
  - `Form.GroupField` is gone, with the `FormGroupFieldProps` and `FormGroupFieldItemProps` types. Use `Form.Fieldset`, with `legend` instead of `label`, and drop the `Form.GroupField.Item` around each row. Target the `fieldset` slot instead of `group-field`. When it is disabled, a plain `Checkbox` or `Switch` in it needs its own `disabled`.
  - A `Form.InputGroup` with several inputs goes in a `Form.Fieldset`, and each input needs an `aria-label`. In a `Form.Field`, the inputs would share one name and submit the wrong values.
  - `Form.Input` in a `Form.InputGroup` becomes `Form.InputGroup.Input`: left as is, it draws a second frame. The group also has the other `InputGroup` parts, and its `Textarea` is bound.
  - `Form.Field` no longer takes `controlId`. Set `id` on the control, or pass `htmlFor` to a `Form.Label` for a control not built on Base UI.
  - `Form.Input` no longer takes `nativeInput`. Use `render` to change its element.

### Patch Changes

- 1ef0a32: The README and the agent skill are reorganized around what a new user, or their agent, needs first.
  
  - A components table lists each component's parts, variants and sizes.
  - The forms guide gains the Zod setup and the empty value of a `Select`.
  - Every component's stories, which ship in `src`, now start with usage examples to copy. The grid of variants is the last story, `Review`.
  - Each skill is a list of steps, with a table to choose a component on the web, and sends agents to those usage stories.
- c05bc0d: **Breaking:** `Autocomplete` replaces `Combobox`, and `Form.Autocomplete` replaces `Form.Combobox`. It is a text input with suggestions, and its value is the text, listed or not:
  
  ```tsx
  <Autocomplete items={['Apple', 'Banana']} onValueChange={(text) => setFruit(text)}>
    <Autocomplete.Input aria-label="Fruit" />
    <Autocomplete.Content>
      <Autocomplete.List>
        {(fruit) => (
          <Autocomplete.Item key={fruit} value={fruit}>
            {fruit}
          </Autocomplete.Item>
        )}
      </Autocomplete.List>
    </Autocomplete.Content>
  </Autocomplete>
  ```
  
  - `onCreate` and `createLabel` are gone: any text is a value. To offer a create option, add the typed text to `items`, and keep it when `onValueChange` reports the reason `item-press`.
  - `multiple`, `Chips`, `Chip`, `ChipsInput`, `Value`, `Trigger` and `Clear` are gone. For tags, keep the picked texts in your own state and clear the input. `Autocomplete.Input` keeps `showClear`, with a `clearLabel`.
  - The suggestions open when the user clicks the input or tabs to it, not when code focuses it. Set `openOnInputClick={false}` to wait for typing.
  - The first suggestion is highlighted as the user types, so Enter picks it. Set `autoHighlight={false}` to let Enter keep the typed text.
  - To pick one item from a fixed list, use `Select`. To pick several, use a group of `Checkbox`.
- f56a18e: `ColorPicker` with a `name` submits its color from the start. Until the first edit, a form received an empty value.
  
  - **Breaking:** the `required` prop is gone. It did nothing: a color picker always has a color.
  - **Breaking:** an edit no longer fires an `input` event from the hidden input. Use `onValueChange`.
  - `dir` now reaches the root element. It was ignored.
  - A drag in `ColorPicker.Area` stops when the browser cancels the touch. The color kept following the pointer.
- eb29447: `ColorPicker` follows its props, and `readOnly` blocks every edit.
  
  - **Breaking:** `value` and `format` are fully controlled. Without an `onValueChange` or `onFormatChange` that updates them, the picker keeps showing the prop.
  - `readOnly` blocks the area, the sliders, the fields, the eye dropper and the format select. The popover still opens.
  - A controlled hex `value` no longer resets the alpha on the next edit, and the hue of a grey can be typed in the HSB field.
  - `onOpenChange` no longer fires when the `open` prop changes.
  - `ColorPicker.Input` follows its own `disabled` and `readOnly`. With `withoutAlpha`, its hex field sits in an `InputGroup` like the other formats, so `className` goes to the group.
  - The HSB text matches the HSB fields. It could differ by 1. `onValueChange` also fires when only that text changes, as with the hue of a grey.
- 72dced9: An unchecked `RadioGroup.Item` gets the dark fill of an unchecked `Checkbox`, so it shows in dark mode.
- 1ef0a32: A `Dialog.Header` inside a `Form` that wraps the dialog's parts keeps its space for the close button, as in `Drawer` and `BottomSheet`.
- 4751a97: Every form label has one look. A disabled `Checkbox`, `Switch` or `RadioGroup.Item` fades to 64% with its label, like a disabled `Input`; on the web `Form.Label` and `Select.Label` fade to 64% instead of 50%. Toggle labels keep the normal line height, so one that wraps no longer has its lines touching and their rows are slightly taller.
- 484c78b: Remove classes that lost to another class on the same element. `InputGroup.Text` and `Select.Trigger` swap a `line-clamp-1` that `flex` overrode for the `overflow-hidden` it still applied. `RadioGroup.Item` writes its focus ring classes itself instead of `focus-ring`, whose transition its own replaced. Nothing changes on screen.
- 9d0a1ac: Remove the `--sidebar-*` tokens and their `*-sidebar-*` color utilities, which no component reads since `Sidebar` was removed; `createTheme` no longer writes them. Form fields put 8px instead of 10px between the label, the control and the description or error.
  
  Font weights follow one rule: 400 for text you read, 500 for text you act on or that names something, 600 for headings. Form errors and table footers drop to 400 on the web (errors on native too); `Menu`, `Select` and `Combobox` group labels rise to 500.
- 2b182e3: Paddings are whole even pixel values: buttons, inputs, textareas, input groups, groups and combobox chips drop the 1px border offset, and the switch track insets its thumb by 2px (now 32×20). Badges get 4px of vertical padding: `sm` 20px, `md` 24px, `lg` 28px, and `h1` / `h2` track at `-0.025em` like the smaller headings. Table rows are whole pixels: the table separates its borders and draws them on the cells.
- 09b26e7: Fix the inputs of a `Form.InputGroup`. An input now reports `aria-invalid` from the errors of its own `name`. Several inputs in one group each keep their own `name` and `id`: they all rendered the last input's, so only that one submitted. `Form.Field` renders a native `<label>` for every control: the label of a `Form.Select` or `Form.RadioGroup` is no longer a `span`, and clicking a select's label opens it. `Form` takes the resolver's output type as a second type argument, as on React Native.
- 12a0040: A `Form.Field` and its control now re-render only when their own error changes, not each time another field validates.
- 50f908c: The thin highlight of outline buttons, `Checkbox` and `Group.Text` sits just inside the border instead of on it, like the text fields. It is an inset shadow, no longer a `::before`, so their `::before` is free for your own styles. To remove the highlight, use `inset-shadow-transparent`.
  
  - In a vertical `Group`, every outline button shows its highlight, not only the one at the edge, so the dividers look slightly heavier.
  - A pressed outline button has no highlight in dark mode. It kept a fainter one.
  - `Checkbox` keeps its shadow with `aria-invalid="false"`.
  - `Group.Text` is no longer `position: relative`.
- 87b39ce: The sources of `Flex`, `Grid`, `XStack` and `YStack` move to `src/components/layout`. Their subpaths don't change. Each story file now holds three usage stories at most.
- 4af06f9: Ship the MIT license text, and leave test files out of the published package.
- 8c70831: **Breaking:** `Input` and `Textarea` render one element, without a wrapper. `data-slot="input-control"` and `data-slot="textarea-control"` are gone: `className` and `data-size` now sit on the `input` (`data-slot="input"`) and the `textarea` (`data-slot="textarea"`). A `className` on `InputGroup.Input`, or on a `Form.Input` in a group, now styles its input. The `classNames` prop of `Input` and `Textarea` is gone: use `className`.
  
  `Input`, `Textarea`, `InputGroup`, `Select.Trigger` and `Combobox.Chips` draw the same frame:
  
  - `Select.Trigger` takes the softer 3px focus ring with a ring-colored border, the softer invalid border, the 64% disabled opacity, the dark fill and the shadow of the other fields.
  - The inner highlight sits inside the border instead of on it, and `Combobox.Chips` gains it. The highlight and the shadow stay when a field is focused, invalid or disabled.
  - A focused chip in `Combobox.Chips` shows its own ring, instead of the ring of the whole box.
  - The text of `Combobox.Input` stops before the clear and trigger buttons.
  - An autofilled `Input` has a transparent fill instead of a tint, and its text is readable in dark mode.
  - An `InputGroup` with `aria-invalid="false"` on an input no longer looks invalid.
  - Icons in `InputGroup.Addon` and `InputGroup.Text` are 16px whatever the group holds.
  - `Input`, `InputGroup` and `Combobox.Chips` are no longer `position: relative`. In a flex row that mixes `Input` and `InputGroup`, widths can shift by a few pixels.
- 2b182e3: Polish details: buttons scale to 0.96 on press (not the link variant, and not with reduced motion), headings balance their lines and body text avoids orphans, badges and the color picker's channel inputs use tabular numbers, and combobox chips and `xs` buttons inside an input group take a radius that nests in their container.
- 73fc87b: `Popover`, `ColorPicker` and `Select` now open above a `Dialog`, `AlertDialog`, `Drawer` or `BottomSheet` instead of behind it.
- 726b097: Internal: components read their props without renaming them. No behavior change.
- 2b182e3: Apply design review feedback. Removed: the `Sidebar` component and the `sm` size of `Combobox.Input`. Menu, Select and Combobox items are medium weight like buttons; inputs, textareas, input groups and combobox chips darken their border on hover like the select trigger; `Select` lists keep their inner padding without a group; buttons trim 2px of padding on the side holding an icon next to a label (`data-icon-start` / `data-icon-end`) on web and native, unless `className` sets its own padding; badges get more horizontal padding; the slider thumb shows its ring on keyboard focus; alert actions sit top-right; tabs are 32px tall like `md` buttons, with a 44px touch area; headings are tracked tighter on web and native.
- 480a0ac: Fix forms that validate on blur: `Form.Select`, `Form.Checkbox`, `Form.Switch` and `Form.RadioGroup` now tell React Hook Form when the user leaves them. A `Form.Select` with its own `name` and no `Form.Field` shows its error. Pressing a `Checkbox`, `Switch` or `RadioGroup.Item` in an `InputGroup.Addon` no longer moves the focus to the text input. Tailwind CSS 4.3 is now the minimum version.
- e144ba5: `Select.Content` with `position="item-aligned"`: a long list opens over its trigger, with a scroll arrow across its top and bottom edges. The popup stopped short of the trigger, and the bottom arrow was clipped.
- 4fb2c15: A size class on `Checkbox` or `RadioGroup.Item` (`className="size-5"`) now replaces the component's own size. Remove the `focus-ring` utility from `base.css`, which no component used.
- 9d0a1ac: `BottomSheet` keeps 8px (16px from `sm`) off the screen's sides. `Tabs.Tab` shrinks while pressed like a button. A checkbox's fill fades and its check draws itself from the left, and a radio's dot scales and fades, on web and native. Values already set when a field mounts don't animate, and native follows the system's Reduce Motion setting like the web.
- 69a0a53: **Breaking:** `classNames` is gone from `Button`, `Checkbox`, `RadioGroup.Item`, `Select.Item`, `Select.Trigger` and `Switch`, with the `SlotClassNames` type. `Slider` keeps it. Target the part's `data-slot` from `className` instead:
  
  - `classNames={{ thumb: 'bg-info' }}` on a `Switch` becomes `className="*:data-[slot=switch-thumb]:bg-info"`.
  - The other slots are `button-loading-indicator`, `checkbox-indicator`, `radio-indicator`, `select-item-indicator` and `select-trigger-icon`.
  - `classNames.label` becomes a class on an element around the control, such as `**:data-[slot=switch-label]:gap-4`.
- 72dced9: Storybook is now the documentation, and the README holds the install steps and links.
  
  - The sidebar groups components by purpose (Actions, Forms, Layout, Content, Overlays, Feedback), under the Getting started, Theming and Recipes guides.
  - Each docs page opens with what the component is for, then its examples, then its props. Every component gains that one-line JSDoc.
  - The review grid, `All`, is renamed `Review`. It draws overlays open and forces hover, focus and pressed states.
  - The components table, composition rules, forms and theming guides move from the README to `skills/<skill>/references`, shipped with the agent skill.
  - The recipes are stories in `src/recipes/Recipes.stories.tsx`.
- 1ef0a32: The classes of Pickle's own stories and tests no longer end up in an app's CSS. They ship in `src`, which the stylesheet scans, and added about 7% to the example app's CSS.
- b4a6999: Components build their classes with `tailwind-variants` instead of `class-variance-authority`. They look the same.
  
  - **Breaking:** variant props no longer accept `null`. Leave the prop out, or pass `undefined`, to get the default.
  - `buttonVariants`, `badgeVariants` and `textVariants` (web) take the same arguments. They now drop a class that a later one overrides, and their `className` wins without `cn`.
- 87b39ce: `Form` leaves 16px between its fields instead of 24px, and `Spinner` turns in 0.6s instead of 1s.
- 6e5c4e0: `Checkbox` and `Switch` render their `label` around the control, like `RadioGroup.Item`. The gap between the control and the text now toggles too, and the label shows a pointer cursor. The label of a `RadioGroup.Item` is as wide as its content, so the empty space after its text no longer selects it. Pressing the label of a `Switch` also stretches its thumb. Links inside the label of a `RadioGroup.Item` or a `Switch` no longer get extra space around them. A `Form.Label` around a disabled toggle no longer fades that toggle twice, and one placed right after a disabled toggle without a `label` no longer fades.
  
  **Breaking:**
  
  - `Checkbox.Label`, `Switch.Label`, `RadioGroup.Item.Label` and their `Form` versions are gone, with the `CheckboxLabelProps` and `SwitchLabelProps` types. Use the `label` prop, which takes any content.
  - `classNames.field` and the `checkbox-field` and `switch-field` slots are gone. The `checkbox-label` and `switch-label` slots now style the whole row.
  - `Checkbox` renders a `span` with `role="checkbox"` instead of a `<button>`, like `Switch` and `RadioGroup.Item`. Target `data-disabled` or `aria-disabled` instead of `:disabled`.
- 2b182e3: Even out type and spacing: `text-small` gets a 16px line height so wrapped lines no longer touch, `h4` is semibold like the other headings, and on the web `Popover.Title` matches the dialog title's font and weight, popups take the `rounded-lg` radius that nests around their items, and `Select` group labels and the `Select` and `Progress` labels line up with their siblings.
- Updated dependencies [9d0a1ac]
- Updated dependencies [4af06f9]
- Updated dependencies [85ff172]
- Updated dependencies [2b182e3]
  - @pickle-ui/tokens@1.0.0-beta.9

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
