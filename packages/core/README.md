# @pickle-ui/core

What Pickle UI's web and React Native packages share: the design tokens as
Tailwind CSS v4 theme variables (light and dark colors, radius scale, type
scale) and `createTheme`, which derives a theme from a brand color. Web apps
using `@pickle-ui/react` already have them. So do React Native apps importing
`@pickle-ui/react-native/styles.css`.

## Web

To use the tokens without the components, import them after Tailwind:

```css
@import 'tailwindcss';
@import '@pickle-ui/core/theme.css';
```

Every token becomes a utility (`bg-primary`, `text-muted-foreground`,
`rounded-lg`, …). Add the `dark` class to an ancestor to switch to the dark
values. Override a variable after the import to retheme; `.dark` overrides
work the same way. The
[theming guide](https://github.com/ugogo/pickle-ui/blob/main/packages/react/skills/pickle-ui-react/references/theming.md)
lists the tokens and the theming options.

## React Native

With [Uniwind](https://uniwind.dev), import `native.css` after Uniwind:

```css
@import 'tailwindcss';
@import 'uniwind';
@import '@pickle-ui/core/native.css';
```

The values are Uniwind's `light` and `dark` themes, so they follow the system
color scheme or `Uniwind.setTheme()`. Text keeps the system font until you name
a family after the import: `@theme { --font-sans: 'Nunito'; }`.

`native.css` holds the values; `theme.css` imports it, maps the `dark` theme to
the `.dark` class and sets the web's font stacks.

## Type scale

`typography.css` holds the sizes behind `Text`'s variants, `--text-h1` …
`--text-code`, each with a line height written as a ratio. Both component
packages import it from their `base.css`, so it comes with the components
whatever color tokens you use. Import it after Tailwind to get the
`text-h1` … `text-code` utilities without the components:

```css
@import '@pickle-ui/core/typography.css';
```

## Motion

`motion.css` holds what the components' transitions share on both platforms:
`--duration-short`, `--duration-normal` and `--duration-long`, the
`--ease-out-strong` curve and `--scale-enter`, where a dialog or popup grows
from. Both component packages import it from their `base.css`. Override a
duration or the scale like any token; React Native keeps its own copy of the
curve.

## Theme

`@pickle-ui/core/theme` exports `createTheme`, which derives the
brand-dependent tokens (`--primary`, `--primary-foreground` and `--ring`)
for the light and dark themes from one color,
and `themeToCss`, which writes the result as CSS rules for the web. In an app,
import them from `@pickle-ui/react/theme`, or `createTheme` alone from
`@pickle-ui/react-native/theme`.

```ts
import { createTheme } from '@pickle-ui/core/theme';

const theme = createTheme({ primary: '#16a34a', radius: '0.5rem' });
// theme.light['--primary'] === 'oklch(…)', theme.dark['--primary'] === 'oklch(…)'
```
