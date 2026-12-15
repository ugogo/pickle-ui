# Theming

The tokens are Uniwind themes. Override them in `global.css` inside
`@variant light` and `@variant dark` blocks, declaring each variable in both
themes, or at runtime with Uniwind's `ScopedVariables` and
`Uniwind.updateCSSVariables`. See the
[`@pickle-ui/tokens` README](https://github.com/ugogo/pickle-ui/blob/main/packages/tokens/README.md#react-native).

To brand an app at runtime, derive the tokens from one color with
`createTheme` and apply the set for the active theme:

```tsx
import { createTheme } from '@pickle-ui/react-native/theme';
import { ScopedVariables, useUniwind } from 'uniwind';

const brand = createTheme({ primary: '#2563eb' });

export function Branded({ children }: { children: React.ReactNode }) {
  const { theme } = useUniwind();
  return <ScopedVariables variables={brand[theme]}>{children}</ScopedVariables>;
}
```

The values are `oklch()` colors: Uniwind resolves them in `className`
utilities (`bg-primary`), but React Native can't read them from a `style`
prop, so draw with the tokens rather than the raw values. Fonts from
`createTheme` apply too, but React Native reads one family name, not a stack.
