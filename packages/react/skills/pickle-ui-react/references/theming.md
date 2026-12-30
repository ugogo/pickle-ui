# Theming

Pickle is styled with Tailwind utilities that resolve to a small set of CSS
variables. Dark mode comes first, then four ways to customize components, from
the broadest to the most targeted.

## Dark mode

Add the `dark` class to `<html>` to switch to the dark theme:

```html
<html class="dark"></html>
```

On an element further down, it leaves out the overlays (`Dialog`, `Menu`,
`Toast`, …), which render at the end of `body`: give each one a container
inside that element with `portalProps={{ container }}`.

Pickle only reacts to that class, never to `prefers-color-scheme` on its own,
so you decide how the scheme is chosen. To follow the system preference, mirror
the media query onto the root element:

```ts
const media = window.matchMedia('(prefers-color-scheme: dark)');
const sync = () => document.documentElement.classList.toggle('dark', media.matches);
sync();
media.addEventListener('change', sync);
```

## 1. Override the design tokens

Every color, radius, and font in Pickle reads from a variable declared in
`@pickle-ui/react/styles.css`. Redefine the ones you need after the import; the
cascade does the rest, and `.dark` overrides work the same way:

```css
@import 'tailwindcss';
@import '@pickle-ui/react/styles.css';

:root {
  --primary: oklch(0.55 0.18 145);
  --primary-foreground: white;
  --radius-lg: 0.75rem;
}

.dark {
  --primary: oklch(0.8 0.16 145);
  --primary-foreground: oklch(0.2 0.05 145);
}
```

Each token is also exposed as a Tailwind color (`bg-primary`,
`text-muted-foreground`, `border-input`, …) so your own markup can
share Pickle's palette.

`@pickle-ui/react/styles.css` is the sum of two files you can also import on their
own:

- `@pickle-ui/react/theme.css` holds the tokens only: the Tailwind theme mapping and
  the light and dark values. Import it to share Pickle's palette in a project
  that does not use the components.
- `@pickle-ui/react/base.css` holds everything else: variant plugins,
  the `.dark` variant, the `Text` type scale, the radius scale, the motion tokens,
  the disabled opacity, shared utilities, and element resets.
  Import it with a token set of your own instead of `theme.css`.

Tokens follow one naming rule: `--x` is a fill and `--x-foreground` is the text
placed on that fill. Status colors (`destructive`, `info`, `success`,
`warning`) add a `-subtle` pair for tinted surfaces such as badges and
alerts: `--x-subtle` is the tint and `--x-subtle-foreground` is the readable
text on it, which also works as colored text on a neutral surface.

| Token                                               | Used for                                                                                                               |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `--background`, `--foreground`                      | Page background and default text.                                                                                      |
| `--card`, `--card-foreground`                       | `Card` surface and text, and the outline buttons and badges in dark mode.                                              |
| `--popover`, `--popover-foreground`                 | Floating surfaces: `Popover`, `Select`, `Autocomplete`, and the outline buttons in light mode.                         |
| `--primary`, `--primary-foreground`                 | Solid primary actions and the text on them.                                                                            |
| `--secondary`, `--secondary-foreground`             | Secondary buttons and badges.                                                                                          |
| `--muted`, `--muted-foreground`                     | Subdued backgrounds and secondary text.                                                                                |
| `--accent`, `--accent-foreground`                   | Hover and highlighted rows (menu items, ghost buttons).                                                                |
| `--destructive`, `--info`, `--success`, `--warning` | Solid status fills, borders, and rings. Each has a `-foreground` for the text on the fill.                             |
| `--destructive-subtle`, `--info-subtle`, …          | Tinted status surfaces. Each has a `-subtle-foreground` for the text on the tint.                                      |
| `--control`                                         | Outline of an unchecked `Checkbox` or `RadioGroup`, the track of `Switch` and `Slider`, and the outline of `Progress`. |
| `--border`, `--input`, `--ring`                     | Default borders, form control borders, focus rings.                                                                    |
| `--radius-xs` … `--radius-2xl`                      | Corners, from a checkbox (`xs`) to a dialog (`2xl`), each with its own value. `rounded-*` reads them.                  |
| `--text-h1` … `--text-code`                         | `Text` sizes (`h1`–`h4`, `lead`, `body`, `small`, `code`), each with a `--line-height`.                                |
| `--text-field`                                      | Text of the fields: 14px, and 16px on iPhones so Safari does not zoom in on focus.                                     |
| `--opacity-disabled`                                | How far a disabled part fades: `0.6`.                                                                                  |
| `--font-sans`, `--font-heading`, `--font-mono`      | Font stacks. Declare them in your `@theme` block.                                                                      |

Pickle avoids raw Tailwind palette colors on themed surfaces, so changing
a token updates every component that depends on it.

The `--text-*` and `--radius-*` sizes are Tailwind theme variables, so you can
set them from `:root` or from your own `@theme` block. Text line heights are ratios, so
`--text-h1: 2.25rem` scales the line height with it. `--text-body` also sizes
`Dialog` and `AlertDialog` descriptions; the compact copy in `Alert`, `Toast`
and `Card.Description` keeps `text-sm`.

## 1b. Generate a theme from a brand color

`createTheme` derives the brand-dependent tokens (`--primary`,
`--primary-foreground` and `--ring`) for both
schemes from one color, picking a readable foreground automatically. Fonts
pass through. Everything else keeps the defaults from `theme.css`.
`@pickle-ui/react-native/theme` has the same function, so both derive the same
theme from the same color.

```ts
import { createTheme, themeToCss } from '@pickle-ui/react/theme';

const theme = createTheme({
  fonts: { sans: 'Inter, sans-serif' },
  primary: '#16a34a',
  primaryDark: '#4ade80', // optional, defaults to a lighter primary
});

themeToCss(theme);
// :root { --primary: oklch(…); --primary-foreground: oklch(1 0 0); … }
// .dark { … }
```

Write that string to a stylesheet at build time, or render it in a `<style>` at
runtime. To brand one part of a page, spread a scheme's variables as inline
styles. Like the `dark` class, they don't reach the overlays, which need
`portalProps={{ container }}`:

```tsx
<div className="dark" style={theme.dark}>
  <Preview />
</div>
```

## 2. Pass `className`

Every component accepts `className`, merged with `tailwind-merge` so your
utilities win over Pickle's defaults without specificity tricks:

```tsx
<Button className="rounded-full px-6">Get started</Button>
<Card.Title className="text-2xl">Overview</Card.Title>
```

The same `cn` helper Pickle uses internally is exported, so you can compose
conditional classes the same way:

```tsx
import { cn } from '@pickle-ui/react/cn';

<Badge className={cn('uppercase', isNew && 'animate-pulse')}>New</Badge>;
```

A `size` is a name (`sm`, `md`, `lg`), never a number. For another size, set a
class. To reuse it, put the class in a component of your own:

```tsx
import { cn } from '@pickle-ui/react/cn';
import { Input, type InputProps } from '@pickle-ui/react/input';

export function CodeInput({ className, ...props }: InputProps) {
  return <Input className={cn('h-12 w-20 text-center', className)} {...props} />;
}
```

To style a part a component renders itself, target its `data-slot` from
`className`:

```tsx
<Checkbox className="*:data-[slot=checkbox-indicator]:bg-success" label="Remember me" />
```

| `className` on       | Slots                      |
| -------------------- | -------------------------- |
| `Button`             | `button-loading-indicator` |
| `Checkbox`           | `checkbox-indicator`       |
| `CheckboxCards.Item` | `checkbox-cards-indicator` |
| `RadioCards.Item`    | `radio-cards-indicator`    |
| `RadioGroup.Item`    | `radio-group-indicator`    |
| `Select.Item`        | `select-item-indicator`    |
| `Select.Trigger`     | `select-trigger-icon`      |
| `Switch`             | `switch-thumb`             |

The label of a `Checkbox`, `RadioGroup.Item` or `Switch` wraps the control, so
target `checkbox-label`, `radio-group-label` or `switch-label` from an element around
it:

```tsx
<div className="**:data-[slot=checkbox-label]:gap-4">
  <Checkbox label="Remember me" />
</div>
```

Three components render nested parts from one set of props, so they take a
`classNames` object: `Slider` (`control`, `indicator`, `thumb`, `track`),
`ScrollArea` (`content`, `viewport`) and `Table` (`container`):

```tsx
<Slider
  classNames={{ thumb: 'size-6', track: 'data-[orientation=horizontal]:h-2' }}
  defaultValue={40}
/>
```

## 3. Render another element

Give a link the look of a `Button` or a `Badge` with `render`:

```tsx
<Button render={<a href="/docs" />} size="sm" variant="outline">
  Docs
</Button>
```

For text, `textVariants` returns the classes of a `Text` as one string. Merge
them with `@pickle-ui/react/cn`. A stock `tailwind-merge` reads `text-h1` …
`text-code` as colors and drops them next to one, so a `cn` of your own must
declare them as font sizes:

```ts
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['body', 'caption', 'code', 'h1', 'h2', 'h3', 'h4', 'lead', 'small'],
    },
  },
});
```

## 4. Target `data-slot` in CSS

Every rendered part carries a stable `data-slot` attribute (`button`, `card`,
`card-title`, `select-item`, `checkbox-indicator`, …). Use it for global rules
or to reach parts that do not take their own `className`.

Parts with visual variants also expose the resolved value as a data
attribute, defaults included, so a rule can target one variant or size. The
attribute sits on the slot listed here:

| Component                               | `data-slot`                              | Attributes                                                                   |
| --------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------- |
| `Button`, `Badge`                       | `button`, `badge`                        | `data-variant`, `data-size`                                                  |
| `Alert`, `Menu.Item`                    | `alert`, `menu-item`                     | `data-variant`                                                               |
| `Avatar`                                | `avatar`                                 | `data-size`                                                                  |
| `Text`                                  | `text`                                   | `data-variant`, plus `data-tone`, `data-weight` and `data-truncate` when set |
| `Dialog.Content`, `AlertDialog.Content` | `dialog-content`, `alert-dialog-content` | `data-size`                                                                  |
| `Drawer.Content`                        | `drawer-content`                         | `data-size`, `data-variant`                                                  |
| `Input`, `Textarea`, `Select.Trigger`   | `input`, `textarea`, `select-trigger`    | `data-size`                                                                  |
| `Checkbox`                              | `checkbox`                               | `data-size`                                                                  |
| `RadioGroup.Item`                       | `radio-group-item`                       | `data-size`                                                                  |
| `Group`                                 | `group`                                  | `data-orientation`                                                           |
| `InputGroup.Addon`                      | `input-group-addon`                      | `data-align`                                                                 |
| `InputGroup.Button`                     | `input-group-button`                     | `data-align`, `data-variant`, `data-size`                                    |
| `Select.Content`                        | `select-content`                         | `data-position`                                                              |
| `Toast.Provider`                        | `toast-viewport`                         | `data-position`                                                              |

Write these rules in `@layer utilities`. Pickle styles parts with utility
classes, and Tailwind orders its layers `theme, base, components, utilities`,
so a rule in `@layer components` loses to them:

```css
@layer utilities {
  [data-slot='card'] {
    @apply shadow-lg;
  }

  [data-slot='button'][data-size='md'] {
    @apply h-10;
  }

  [data-slot='button'][data-variant='default'] {
    @apply border-indigo-600 bg-indigo-600 hover:bg-indigo-600/90;
  }

  [data-slot='checkbox-indicator'] svg {
    stroke-width: 3;
  }
}
```

A global rule like these wins over a `className` on a single instance too; mark
the one-off utility important (`className="shadow-none!"`) to beat it.

`data-slot` names and these data attribute values are part of the public API
and follow the component and prop names in kebab-case, so renaming one is a
breaking change.
