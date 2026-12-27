# Components share their styles through `@pickle-ui/core`

`@pickle-ui/react` and `@pickle-ui/react-native` each declared the look of the same components, and the two copies drifted. [ADR 0001](0001-shared-code-lives-in-tokens.md) kept class strings in each package because the platforms style some things differently. A proof of concept on `Button` and `Badge` showed that most of their classes are the same: 98 shared, 54 for the web alone and 11 for React Native alone on `Button`.

So a component on both platforms declares its look once, in one `tv` that both packages import. Each package adds what only its platform draws with `extend`:

```ts
const button = tv({
  extend: sharedButton,
  slots: { base: 'cursor-pointer …' },
  variants: { variant: { ghost: { base: 'hover:bg-accent …' } } },
});
```

- **A class is shared unless one platform can't draw it.** An extension only adds: it never overrides or repeats a shared class.
- **A component has the same parts on both platforms**, and the same `tv` slots. The more slots match, the more styling is shared. When the platforms draw a part differently, the slot stays and the markup adapts.
- **`@pickle-ui/tokens` becomes `@pickle-ui/core`.** It already held `createTheme`, and it now holds the shared styles, `tv` and its `tailwind-merge` setup, so "tokens" no longer describes it. Renaming costs less during the beta than after it.

Components move one at a time, `Button` and `Badge` first.

## Alternatives

- **One `tv` with a slot for the web's classes.** Uniwind compiles every class in the files it scans, used or not: those of `Button` alone made the native stylesheet 9% larger. With `extend`, it doesn't grow.
- **A separate package for the styles.** They change with the tokens they use, and both component packages would need the two packages at matching versions.

## Consequences

- A component's styling is split across two files.
- Changing a shared class releases all three packages.
- `@pickle-ui/core` depends on `tailwind-variants` and `tailwind-merge`.
- Apps that import `@pickle-ui/tokens` directly change the name. Most import the tokens through `@pickle-ui/react` or `@pickle-ui/react-native` and change nothing.
- `@pickle-ui/core` has to be published once by hand, then given npm Trusted Publishing, before the first release that includes it. `@pickle-ui/tokens` is then deprecated on npm.
