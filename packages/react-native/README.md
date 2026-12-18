# @pickle-ui/react-native

Pickle UI components for React Native apps built with Expo, styled with
Pickle's tokens through [Uniwind](https://uniwind.dev). They reuse the names
of `@pickle-ui/react` (`variant`, `size`, `tone`, `Card.Header`, …) with
the same dimensions, on React Native primitives and, for the overlays,
[`@rn-primitives`](https://rnprimitives.com).

Browse them in the [Storybook](https://ugogo.github.io/pickle-ui/react-native/),
rendered in the browser through react-native-web.

## Install

In an Expo app, install the package with Uniwind and Tailwind CSS v4.2 or
later:

```bash
npx expo install @pickle-ui/react-native@beta uniwind tailwindcss @expo/ui
```

Point Uniwind's Metro plugin at your stylesheet in `metro.config.js`:

```js
const { getDefaultConfig } = require('expo/metro-config');
const { withUniwindConfig } = require('uniwind/metro');

module.exports = withUniwindConfig(getDefaultConfig(__dirname), {
  cssEntryFile: './src/global.css',
  dtsFile: './src/uniwind-types.d.ts',
});
```

Import Pickle's stylesheet in `src/global.css`, and import that file once
from your root layout:

```css
@import '@pickle-ui/react-native/styles.css';
```

`styles.css` brings Tailwind, Uniwind, the tokens and the components' classes,
so don't import `tailwindcss` or `uniwind` again. Uniwind compiles each
imported stylesheet on its own to find themes, and the tokens only compile
after Tailwind and Uniwind, which is why they come from the same file.

To bring your own token set, import its pieces instead: `tailwindcss`,
`uniwind`, your tokens as Uniwind themes, then
`@pickle-ui/react-native/base.css`, which adds the components to Uniwind's
content sources, the `Text` type scale and the font defaults.

To use your app's font, set `--font-sans` to one family name after the import
(`@theme { --font-sans: 'Nunito'; }`) and load its faces under that name with
expo-font; each text's weight picks its face. Headings follow, unless you also
set `--font-heading`. Without `--font-sans`, text keeps the system font.

Load every weight under that one name (expo-font's `fontDefinitions`, in
`useFonts` or its config plugin) rather than declaring a family per weight
(`--font-sans-medium`, as Uniwind's FAQ does): the components only read
`--font-sans` and `--font-heading`, so they'd draw the regular face at every
weight.

Render a `PortalHost` in your root layout, after the screens: the overlays,
such as `Dialog`, draw in it. Give Uniwind the safe area too, so a dialog
clears the notch and the home indicator:

```tsx
import { PortalHost } from '@pickle-ui/react-native/portal-host';
import { SafeAreaListener } from 'react-native-safe-area-context';
import { Uniwind } from 'uniwind';

export default function Layout() {
  return (
    <SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)} style={{ flex: 1 }}>
      <Stack />
      <PortalHost />
    </SafeAreaListener>
  );
}
```

Then use the components:

```tsx
import { Button, Card, Text } from '@pickle-ui/react-native';

export function Welcome() {
  return (
    <Card>
      <Card.Header>
        <Card.Title>Welcome</Card.Title>
        <Card.Description>Pickle UI on iOS and Android.</Card.Description>
      </Card.Header>
      <Card.Content>
        <Button onPress={() => {}}>Get started</Button>
      </Card.Content>
    </Card>
  );
}
```

[`examples/mobile`](https://github.com/ugogo/pickle-ui/tree/main/examples/mobile)
is a complete app with the setup steps, token overrides and runtime brand
colors.

## Documentation

The [Storybook](https://ugogo.github.io/pickle-ui/react-native/) is the
documentation. It opens on these guides:

- **Getting started**: this install.
- **Theming**: tokens as Uniwind themes, and brand colors at runtime.
- **Recipes**: several components working together.

Each component has a page: what it is for, its examples with their code, and its
props. The same reference ships in the package, for agents and offline reading:

| File                                                                      | Holds                                                                            |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| [`components.md`](skills/pickle-ui-react-native/references/components.md) | Every export, with its subpath and props, and where native differs from the web. |
| [`theming.md`](skills/pickle-ui-react-native/references/theming.md)       | Token overrides and `createTheme`.                                               |

## Use with AI agents

The package ships an agent skill for the installed version, at
`node_modules/@pickle-ui/react-native/skills/pickle-ui-react-native/SKILL.md`.
It tells the agent the rules to follow, and where the package documents the
rest.

Point your agent at it from your project's `AGENTS.md` or `CLAUDE.md`:

```md
Before building UI with @pickle-ui/react-native, read
node_modules/@pickle-ui/react-native/skills/pickle-ui-react-native/SKILL.md.
```

Or copy the `pickle-ui-react-native` folder into your agent's skills directory,
such as `.claude/skills` or `.agents/skills`, and copy it again after each
upgrade.
