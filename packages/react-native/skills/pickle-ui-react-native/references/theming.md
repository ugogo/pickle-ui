# Theming

The tokens are Uniwind themes. Override them in `global.css` inside
`@variant light` and `@variant dark` blocks, declaring each variable in both
themes:

```css
@import '@pickle-ui/react-native/styles.css';

@layer theme {
  :root {
    --radius-lg: 0.75rem;

    @variant light {
      --primary: oklch(0.58 0.15 140);
      --primary-foreground: oklch(0.99 0 0);
    }

    @variant dark {
      --primary: oklch(0.78 0.17 135);
      --primary-foreground: oklch(0.2 0.04 140);
    }
  }
}
```

At runtime, use Uniwind's `ScopedVariables` and `Uniwind.updateCSSVariables`.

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

## Sizes

A `size` is a name (`sm`, `md`, `lg`), never a number. For another size, set a
class. To reuse it, put the class in a component of your own:

```tsx
import { cn } from '@pickle-ui/react-native/cn';
import { Input, type InputProps } from '@pickle-ui/react-native/input';

export function CodeInput({ className, ...props }: InputProps) {
  return <Input className={cn('h-12 w-20 text-center', className)} {...props} />;
}
```
