# Pickle UI

A React component library built with Base UI and Tailwind CSS v4.

Browse every component in the [Storybook](https://ugogo.github.io/pickle-ui/).

## Use Pickle UI

Install Pickle with its peer dependencies. React Hook Form is only used by
the `Form` components, but it is declared as a peer so your package manager
expects it:

```bash
pnpm add @pickle-ui/react tailwindcss react-hook-form
```

Pickle requires Tailwind CSS v4.3 or later and React 18 or 19.

To match Pickle's Storybook typography, install Geist and JetBrains Mono:

```bash
pnpm add @fontsource-variable/geist @fontsource/jetbrains-mono
```

Then load the fonts and your application stylesheet from the application entry
point:

```tsx
import '@fontsource-variable/geist/wght.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import './app.css';
```

Create `app.css`:

```css
@import 'tailwindcss';
@import '@pickle-ui/react/styles.css';

@theme {
  --font-sans: 'Geist Variable', ui-sans-serif, system-ui, sans-serif;
  --font-heading: var(--font-sans);
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
}

@layer base {
  body {
    @apply bg-background text-foreground relative;
  }

  html {
    @apply font-sans antialiased;
  }

  #root {
    @apply isolate;
  }
}
```

`relative` on `body` anchors the dialog and drawer backdrops: on iOS 26 Safari
they are positioned absolutely, as a fixed backdrop leaves a gap under the
toolbar.

`isolate` on the element your app renders into (`#root` here) makes it a
stacking context, so popups, which render at the end of `body`, paint above a
`z-index` anywhere in the app.

The font packages are optional. Omit their imports and the `@theme` block to
use Tailwind's system font stacks.

You do not need to add Pickle to your Tailwind `@source` list: the stylesheet
declares its own component sources, so every class Pickle uses is generated
alongside yours.

Fields use 14px text, and iOS Safari zooms into a focused field below 16px. To
avoid it, add `maximum-scale=1` to your viewport meta tag; pinch zoom still
works on iOS:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
```

Import components from `@pickle-ui/react`:

```tsx
import { Button } from '@pickle-ui/react';

export function App() {
  return <Button>Click me</Button>;
}
```

For smaller bundles, import only the components you need via subpath exports:

```tsx
import { Button } from '@pickle-ui/react/button';
import { Form } from '@pickle-ui/react/form';
```

Subpaths use the same named exports as the root entry (for example `Button` from
`@pickle-ui/react/button`, not a default export).

| Subpath                                                | Exports                                                                                                                              |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `@pickle-ui/react/alert`                               | `Alert` with `Icon`, `Title`, `Description`, `Action`                                                                                |
| `@pickle-ui/react/alert-dialog`                        | `AlertDialog` with `Trigger`, `Content`, `Header`, `Title`, `Description`, `Footer`, `Close`                                         |
| `@pickle-ui/react/autocomplete`                        | `Autocomplete`, a text input with suggestions, with `Input`, `Content`, `List`, `Item`, `Group`, `Empty`, …                          |
| `@pickle-ui/react/avatar`                              | `Avatar` with `Image`, `Fallback`, `Group`                                                                                           |
| `@pickle-ui/react/badge`                               | `Badge`, `badgeVariants`                                                                                                             |
| `@pickle-ui/react/bottom-sheet`                        | `BottomSheet`, rising from below, with `Trigger`, `Content`, `Header`, `Title`, `Description`, `Panel`, `Footer`, `Close`            |
| `@pickle-ui/react/button`                              | `Button`, `buttonVariants`                                                                                                           |
| `@pickle-ui/react/card`                                | `Card` with `Header`, `Title`, `Description`, `Action`, `Content`, `Footer`                                                          |
| `@pickle-ui/react/checkbox`                            | `Checkbox`, with an optional `label`                                                                                                 |
| `@pickle-ui/react/checkbox-group`                      | `CheckboxGroup`, checkboxes sharing one array value, with an optional select-all parent                                              |
| `@pickle-ui/react/color-picker`                        | `ColorPicker` with `Trigger`, `Content`, `Area`, `HueSlider`, `AlphaSlider`, `Swatch`, `Input`, …                                    |
| `@pickle-ui/react/dialog`                              | `Dialog` with `Trigger`, `Content`, `Header`, `Title`, `Description`, `Panel`, `Footer`, `Close`                                     |
| `@pickle-ui/react/drawer`                              | `Drawer`, sliding in from the right or left, with `Trigger`, `Content`, `Header`, `Title`, `Description`, `Panel`, `Footer`, `Close` |
| `@pickle-ui/react/flex`, `@pickle-ui/react/grid`       | `Flex`, `Grid` layout primitives                                                                                                     |
| `@pickle-ui/react/x-stack`, `@pickle-ui/react/y-stack` | `XStack`, `YStack` row and column shorthands                                                                                         |
| `@pickle-ui/react/form`                                | `Form` with `Field`, `Fieldset`, `Label`, `Description`, `Error`, `Button` and every React Hook Form-bound control                   |
| `@pickle-ui/react/group`                               | `Group` with `Separator`, `Text`, for attached button and input groups                                                               |
| `@pickle-ui/react/input`                               | `Input`                                                                                                                              |
| `@pickle-ui/react/input-group`                         | `InputGroup` with `Input`, `Textarea`, `Addon`, `Button`, `Text`                                                                     |
| `@pickle-ui/react/menu`                                | `Menu` with `Trigger`, `Content`, `Item`, `CheckboxItem`, `RadioGroup`, `Sub`, `Shortcut`, …                                         |
| `@pickle-ui/react/popover`                             | `Popover` with `Trigger`, `Content`, `Header`, `Title`, `Description`, `Close`                                                       |
| `@pickle-ui/react/progress`                            | `Progress` with `Label`, `Value`, `Track`, `Indicator`                                                                               |
| `@pickle-ui/react/radio-group`                         | `RadioGroup` with `Item`                                                                                                             |
| `@pickle-ui/react/scroll-area`                         | `ScrollArea` with `Viewport`, `Scrollbar`, `Thumb`, `Corner`                                                                         |
| `@pickle-ui/react/select`                              | `Select` with `Trigger`, `Value`, `Content`, `Item`, `Group`, …                                                                      |
| `@pickle-ui/react/separator`                           | `Separator`                                                                                                                          |
| `@pickle-ui/react/slider`                              | `Slider` with `Label`, `Value`, `Marks`                                                                                              |
| `@pickle-ui/react/spinner`                             | `Spinner`                                                                                                                            |
| `@pickle-ui/react/switch`                              | `Switch`, with an optional `label`                                                                                                   |
| `@pickle-ui/react/table`                               | `Table` with `Header`, `Body`, `Footer`, `Row`, `Head`, `Cell`, `Caption`                                                            |
| `@pickle-ui/react/tabs`                                | `Tabs` with `List`, `Tab`, `Panel`                                                                                                   |
| `@pickle-ui/react/text`                                | `Text`, `textVariants` for headings and body copy                                                                                    |
| `@pickle-ui/react/textarea`                            | `Textarea`, growing with its content                                                                                                 |
| `@pickle-ui/react/toast`                               | `Toast` with `Provider`, `useToast` and the `manager` for toasts outside React                                                       |
| `@pickle-ui/react/tooltip`                             | `Tooltip` with `Trigger`, `Content`, `Provider`                                                                                      |
| `@pickle-ui/react/cn`                                  | `cn` class helper                                                                                                                    |
| `@pickle-ui/react/theme`                               | `createTheme`, `themeToCss`                                                                                                          |

Interactive components and their parts take Base UI's `render` prop to swap
the element they render, for example
`<Button render={<a href="/docs" />}>Docs</Button>` or
`<Popover.Trigger render={<Button variant="outline" />}>Edit</Popover.Trigger>`.
`Text` and the layout primitives take `as` to change their tag. Parts are
reached through their component (`Popover.Title`), never imported under their
own names.

Icons are plain SVG children: any icon library works, and buttons, badges and
input addons size and space the SVG for you.

Pickle supplies its component styles, light theme, and `.dark` theme. Add the
`dark` class to an ancestor to enable dark mode:

```tsx
<div className="dark">
  <App />
</div>
```

Pickle only reacts to that class, never to `prefers-color-scheme` on its own,
so you decide how the scheme is chosen. To follow the system preference, mirror
the media query onto the root element:

```ts
const media = window.matchMedia('(prefers-color-scheme: dark)');
const sync = () => document.documentElement.classList.toggle('dark', media.matches);
sync();
media.addEventListener('change', sync);
```

Use `Form` as a React Hook Form-only compound API. Pass the return value from
`useForm` to the `form` prop; form-aware controls read that provider and either
inherit the nearest `Form.Field` name or accept their own `name` prop.

```tsx
import { useForm } from 'react-hook-form';
import { Form } from '@pickle-ui/react/form';

type SignUpValues = {
  email: string;
  role: string;
};

export function SignUpForm() {
  const form = useForm<SignUpValues>({
    defaultValues: { email: '', role: 'designer' },
  });

  return (
    <Form form={form} onSubmit={(values) => console.log(values)}>
      <Form.Field label="Email" name="email">
        <Form.Input autoComplete="email" />
      </Form.Field>

      <Form.Field label="Role" name="role">
        <Form.Select>
          <Form.Select.Trigger>
            <Form.Select.Value placeholder="Select a role" />
          </Form.Select.Trigger>
          <Form.Select.Content>
            <Form.Select.Item value="designer">Designer</Form.Select.Item>
            <Form.Select.Item value="engineer">Engineer</Form.Select.Item>
          </Form.Select.Content>
        </Form.Select>
      </Form.Field>

      <Form.Button type="submit">Save</Form.Button>
    </Form>
  );
}
```

`Select.Value` shows the label of the selected `Select.Item`, found among the
select's children. When the items sit in a component of your own, or the list
is long, pass the labels in `items`. Type the value with a type argument:
`<Select<Role>>`.

```tsx
<Form.Select items={{ designer: 'Designer', engineer: 'Engineer' }}>
  …
  <Form.Select.Content>
    {roles.map((role) => (
      <RoleItem key={role} value={role} />
    ))}
  </Form.Select.Content>
</Form.Select>
```

Checkboxes that share one value, an array, go in `Form.CheckboxGroup`. Each
checkbox's `value` joins the array when it is checked. Add `allValues` and a
`Checkbox` with `parent` for a select-all checkbox.

```tsx
<Form.Field label="Grocery list" name="list">
  <Form.CheckboxGroup>
    {ingredients.map((ingredient) => (
      <Checkbox key={ingredient.id} label={ingredient.name} value={ingredient.id} />
    ))}
  </Form.CheckboxGroup>
</Form.Field>
```

An input with an addon is a `Form.InputGroup`. Its `Input` and `Textarea` are
bound like `Form.Input`, and the group draws their frame:

```tsx
<Form.Field label="Website" name="website">
  <Form.InputGroup>
    <Form.InputGroup.Addon>https://</Form.InputGroup.Addon>
    <Form.InputGroup.Input />
  </Form.InputGroup>
</Form.Field>
```

A `Form.Field` holds one value and one control. Several go in a `Form.Fieldset`,
a group named by its `legend`:

```tsx
<Form.Fieldset legend="Contact">
  <Form.Field label="Email" name="email">
    <Form.Input />
  </Form.Field>
  <Form.Field label="Phone" name="phone">
    <Form.Input />
  </Form.Field>
</Form.Fieldset>
```

- A control with its own `label` or `aria-label` (a row of checkboxes, the inputs
  of one `Form.InputGroup`, a stepper) goes in the fieldset without a `Form.Field`.
- `name` shows the error of a value the whole group edits, such as an array.
  `description` and `error` work as on `Form.Field`.
- `disabled` disables every `Form.Field` and `Form` control in it. A plain
  `Checkbox` or `Switch` needs its own `disabled`.

Set an `id` on the control, or on `Form.Autocomplete` itself: the field's label
follows it. A control not built on Base UI, such as a plain `<input>`, needs
`<Form.Label htmlFor="…">` instead of the field's `label`.

Validate in React Hook Form, not with the browser's constraints. `required`,
`type="email"`, `min` or `pattern` run the browser's own checks: they turn the
control red with no message. Express them in the schema, and use
`inputMode="email"` for the email keyboard.

An `AlertDialog` that waits for a request before it closes controls `open`. Its
action is a plain button, not `AlertDialog.Close`, and `onOpenChange` ignores
Escape and the backdrop while the request runs:

```tsx
function DeleteProject({ onDelete }: { onDelete: () => Promise<void> }) {
  const [open, setOpen] = React.useState(false);
  const [pending, setPending] = React.useState(false);

  return (
    <AlertDialog onOpenChange={(next) => pending || setOpen(next)} open={open}>
      <AlertDialog.Trigger render={<Button variant="destructive" />}>Delete</AlertDialog.Trigger>
      <AlertDialog.Content>
        <AlertDialog.Header>
          <AlertDialog.Title>Delete project?</AlertDialog.Title>
        </AlertDialog.Header>
        <AlertDialog.Footer>
          <AlertDialog.Close disabled={pending} render={<Button variant="outline" />}>
            Cancel
          </AlertDialog.Close>
          <Button
            disabled={pending}
            onClick={async () => {
              setPending(true);

              try {
                await onDelete();
                setOpen(false);
              } finally {
                setPending(false);
              }
            }}
            variant="destructive"
          >
            {pending ? 'Deleting…' : 'Delete'}
          </Button>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog>
  );
}
```

A disabled button gets no pointer events, so a tooltip on it goes on a wrapper
that can take focus:

```tsx
<Tooltip>
  <Tooltip.Trigger render={<span className="inline-flex" tabIndex={0} />}>
    <Button disabled>Publish</Button>
  </Tooltip.Trigger>
  <Tooltip.Content>Add a title first</Tooltip.Content>
</Tooltip>
```

## Use with AI agents

The package ships an agent skill matching the installed version, at
`node_modules/@pickle-ui/react/skills/pickle-ui-react/SKILL.md`. It points the agent
at this README and the component sources, and lists the API rules to
follow.

Point your agent at it from your project's `AGENTS.md` or `CLAUDE.md`:

```md
Before building UI with @pickle-ui/react, read
node_modules/@pickle-ui/react/skills/pickle-ui-react/SKILL.md.
```

Or copy the `pickle-ui-react` folder into your agent's skills directory, such as
`.claude/skills` or `.agents/skills`.

## Theming

Pickle is styled with Tailwind utilities that resolve to a small set of CSS
variables. There are four ways to customize components, from the broadest to
the most targeted.

### 1. Override the design tokens

Every color, radius, and font in Pickle reads from a variable declared in
`@pickle-ui/react/styles.css`. Redefine the ones you need after the import; the
cascade does the rest, and `.dark` overrides work the same way:

```css
@import 'tailwindcss';
@import '@pickle-ui/react/styles.css';

:root {
  --primary: oklch(0.55 0.18 145);
  --primary-foreground: white;
  --radius: 0.75rem;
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
  that does not use the components. It re-exports `@pickle-ui/tokens/theme.css`,
  which `@pickle-ui/react` installs as a dependency.
- `@pickle-ui/react/base.css` holds everything else: animation and variant
  plugins, the `.dark` variant, the `Text` type scale (from
  `@pickle-ui/tokens/typography.css`), shared utilities, and element resets.
  Import it with a token set of your own instead of `theme.css`.

Tokens follow one naming rule: `--x` is a fill and `--x-foreground` is the text
placed on that fill. Status colors (`destructive`, `info`, `success`,
`warning`) add a `-subtle` pair for tinted surfaces such as badges and
alerts: `--x-subtle` is the tint and `--x-subtle-foreground` is the readable
text on it, which also works as colored text on a neutral surface.

| Token                                               | Used for                                                                                   |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `--background`, `--foreground`                      | Page background and default text.                                                          |
| `--card`, `--card-foreground`                       | `Card` surface and text.                                                                   |
| `--popover`, `--popover-foreground`                 | Floating surfaces: `Popover`, `Select`, `Autocomplete`, outline buttons.                   |
| `--primary`, `--primary-foreground`                 | Solid primary actions and the text on them.                                                |
| `--secondary`, `--secondary-foreground`             | Secondary buttons and badges.                                                              |
| `--muted`, `--muted-foreground`                     | Subdued backgrounds and secondary text.                                                    |
| `--accent`, `--accent-foreground`                   | Hover and highlighted rows (menu items, ghost buttons).                                    |
| `--destructive`, `--info`, `--success`, `--warning` | Solid status fills, borders, and rings. Each has a `-foreground` for the text on the fill. |
| `--destructive-subtle`, `--info-subtle`, …          | Tinted status surfaces. Each has a `-subtle-foreground` for the text on the tint.          |
| `--border`, `--input`, `--ring`                     | Default borders, form control borders, focus rings.                                        |
| `--chart-1` … `--chart-5`                           | Categorical chart colors.                                                                  |
| `--radius`                                          | Base radius. `rounded-sm` through `rounded-2xl` derive from it.                            |
| `--text-h1` … `--text-code`                         | `Text` sizes (`h1`–`h4`, `lead`, `body`, `small`, `code`), each with a `--line-height`.    |
| `--font-sans`, `--font-heading`, `--font-mono`      | Font stacks. Declare them in your `@theme` block.                                          |

Pickle avoids raw Tailwind palette colors on themed surfaces, so changing
a token updates every component that depends on it.

The `--text-*` sizes are Tailwind theme variables, so you can set them from
`:root` or from your own `@theme` block. Their line heights are ratios, so
`--text-h1: 2.25rem` scales the line height with it. `--text-body` also sizes
`Dialog` and `AlertDialog` descriptions; the compact copy in `Alert`, `Toast`
and `Card.Description` keeps `text-sm`.

### 1b. Generate a theme from a brand color

`createTheme` derives the brand-dependent tokens (`--primary`,
`--primary-foreground` and `--ring`) for both
schemes from one color, picking a readable foreground automatically. Radius
and fonts pass through. Everything else keeps the defaults from `theme.css`.
It comes from `@pickle-ui/tokens/theme`, so React Native apps derive the same
theme from the same color.

```ts
import { createTheme, themeToCss } from '@pickle-ui/react/theme';

const theme = createTheme({
  fonts: { sans: 'Inter, sans-serif' },
  primary: '#16a34a',
  primaryDark: '#4ade80', // optional, defaults to a lighter primary
  radius: '0.5rem',
});

themeToCss(theme);
// :root { --primary: oklch(…); --primary-foreground: oklch(1 0 0); … }
// .dark { … }
```

Write that string to a stylesheet at build time, or apply a scheme at runtime
by spreading its variables as inline styles:

```tsx
<div className="dark" style={theme.dark}>
  <App />
</div>
```

### 2. Pass `className`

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

To style a part a component renders itself, target its `data-slot` from
`className`:

```tsx
<Checkbox className="*:data-[slot=checkbox-indicator]:bg-success" label="Remember me" />
```

| `className` on    | Slots                      |
| ----------------- | -------------------------- |
| `Button`          | `button-loading-indicator` |
| `Checkbox`        | `checkbox-indicator`       |
| `RadioGroup.Item` | `radio-indicator`          |
| `Select.Item`     | `select-item-indicator`    |
| `Select.Trigger`  | `select-trigger-icon`      |
| `Switch`          | `switch-thumb`             |

The label of a `Checkbox`, `RadioGroup.Item` or `Switch` wraps the control, so
target `checkbox-label`, `radio-label` or `switch-label` from an element around
it:

```tsx
<div className="**:data-[slot=checkbox-label]:gap-4">
  <Checkbox label="Remember me" />
</div>
```

`Slider` renders four nested parts, so it takes a `classNames` object with
`control`, `indicator`, `thumb` and `track`:

```tsx
<Slider classNames={{ thumb: 'size-6', track: 'h-2' }} defaultValue={40} />
```

### 3. Reuse the variant functions

`Button`, `Badge` and `Text` export their `tailwind-variants` function
(`buttonVariants`, `badgeVariants`, `textVariants`). Apply Pickle's styling to
any element, or extend a variant without wrapping the component:

```tsx
import { buttonVariants } from '@pickle-ui/react/button';
import { cn } from '@pickle-ui/react/cn';

<a className={buttonVariants({ variant: 'outline', size: 'sm' })} href="/docs">
  Docs
</a>;

<button className={cn(buttonVariants({ variant: 'ghost' }), 'text-info-subtle-foreground')}>
  Info
</button>;
```

Merge them with `@pickle-ui/react/cn`. A stock `tailwind-merge` reads `text-h1` …
`text-code` from `textVariants` as colors and drops them next to one, so a
`cn` of your own must declare them as font sizes:

```ts
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['body', 'code', 'h1', 'h2', 'h3', 'h4', 'lead', 'small'],
    },
  },
});
```

### 4. Target `data-slot` in CSS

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
| `Text`                                  | `text`                                   | `data-variant`, plus `data-tone`, `data-weight` and `data-truncate` when set |
| `Dialog.Content`, `AlertDialog.Content` | `dialog-content`, `alert-dialog-content` | `data-size`                                                                  |
| `Drawer.Content`                        | `drawer-content`                         | `data-size`, `data-variant`                                                  |
| `Input`, `Textarea`                     | `input`, `textarea`                      | `data-size`                                                                  |
| `Checkbox`                              | `checkbox`                               | `data-size`                                                                  |
| `RadioGroup.Item`                       | `radio`                                  | `data-size`                                                                  |
| `Group`                                 | `group`                                  | `data-orientation`                                                           |
| `InputGroup.Addon`                      | `input-group-addon`                      | `data-align`                                                                 |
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
    @apply h-9;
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

## Upgrading from 0.x

Version 1.0 renames a few styling APIs. Search your code for these and update
them:

- **Package name.** `pickle-ui` is now published as `@pickle-ui/react`.
  Replace the dependency and every import, stylesheets included:
  `pickle-ui/button` becomes `@pickle-ui/react/button` and
  `pickle-ui/styles.css` becomes `@pickle-ui/react/styles.css`.
- **Status tokens.** `--destructive-foreground`, `--info-foreground`,
  `--success-foreground` and `--warning-foreground` now hold the text color for
  a solid fill (white, or amber-950 for warning). Tinted text such as
  `text-destructive-foreground` on a badge becomes
  `text-destructive-subtle-foreground`, and tinted backgrounds like
  `bg-destructive/8` become `bg-destructive-subtle`, which already adapts to
  dark mode.
- **Chart palette.** The light `--chart-1` … `--chart-5` values changed to
  match the dark hues (blue, emerald, amber, purple, rose). Override them if
  your charts relied on the previous colors.
- **Slot class props.** `thumbClassName` and `trackClassName` on `Slider`
  become `classNames={{ thumb, track }}`. `labelClassName` on `Checkbox`,
  `Switch` and `RadioGroup.Item`, and `classNames` everywhere but on `Slider`,
  become [`data-slot` classes](#2-pass-classname).
- **Input and Textarea.** Each renders one element, without a wrapper.
  `className` and `data-size` sit on the `input` or the `textarea`.
  `[data-slot='input-control']` becomes `[data-slot='input']`, and
  `[data-slot='textarea-control']` becomes `[data-slot='textarea']`.
  `classNames.input` and `classNames.textarea` become `className`.
- **Checkbox, Switch and RadioGroup.** The label wraps the control.
  `Checkbox.Label`, `Switch.Label` and `RadioGroup.Item.Label` become the
  `label` prop. `[data-slot='checkbox-field']` and
  `[data-slot='switch-field']` become `[data-slot='checkbox-label']` and
  `[data-slot='switch-label']`.
- **Stylesheet.** `@pickle-ui/react/styles.css` is unchanged as the entry point. It is
  now split into `@pickle-ui/react/theme.css` and `@pickle-ui/react/base.css`, and no longer
  depends on the `shadcn` package.

## Development

This package lives in the `packages/react` folder of the Pickle UI monorepo.
Run these from the repository root:

```bash
pnpm install
pnpm run storybook:web # Storybook on http://localhost:6006, theme toggle in the toolbar
pnpm run build
pnpm run typecheck
pnpm run test
pnpm run lint
```

## Releasing

Releases use [Changesets](https://changesets.dev): every pull request that
changes a package adds one (`pnpm changeset`), and merging the "Version
Packages" pull request on `main` publishes. The repository's
`.changeset/README.md` has the rules.

## License

MIT
