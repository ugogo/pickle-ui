# Mobile example

An Expo app (iOS and Android) built with `@pickle-ui/react-native` and
Pickle's tokens through [Uniwind](https://uniwind.dev): the same project list
and form as the web example, a light / dark / system switch and runtime brand
colors.

```bash
pnpm example:mobile   # from the repository root, then press i or a
```

You need the iOS Simulator (Xcode) or an Android emulator, or a phone with
[Expo Go](https://expo.dev/go) to scan the QR code. If another Metro server
holds port 8081, Expo offers the next port.

`src/components` only holds the screen's own pieces, styled with token
utilities. See
[What carries over to native](../README.md#what-carries-over-to-native).

## Files

| File                                | Shows                                                     |
| ----------------------------------- | --------------------------------------------------------- |
| `metro.config.js`                   | `withUniwindConfig` pointing at the CSS entry             |
| `src/global.css`                    | Setup, token overrides as Uniwind themes, the app's font  |
| `src/app/_layout.tsx`               | Loading the CSS and the font, header colors, `PortalHost` |
| `src/app/index.tsx`                 | `ScopedVariables` applying a brand to part of the screen  |
| `src/brands.ts`                     | Runtime brands derived with `createTheme`                 |
| `src/components/ThemeControls.tsx`  | `Uniwind.setTheme`, brand swatches                        |
| `src/components/ProjectList.tsx`    | A controlled `BottomSheet`, an `AlertDialog` for deletes  |
| `src/components/NewProjectForm.tsx` | `Input`, tokens on a native `Switch`, `className` merge   |

## Setup in your own app

1. Create an Expo Router app and clear its demo screens. They don't
   typecheck on their own, and copied screens would sit next to them.

   ```bash
   npx create-expo-app@latest my-app
   cd my-app
   npm run reset-project   # answer n: don't keep the demo in /example
   ```

2. Add Pickle, Uniwind and Tailwind:

   ```bash
   npx expo install @pickle-ui/react-native@beta uniwind tailwindcss @expo/ui react-hook-form
   ```

3. Copy `metro.config.js` without the `unstable_conditionNames` block. It
   points Uniwind at `src/global.css` and writes `src/uniwind-types.d.ts`.

4. Replace the contents of `src/global.css` (the template already has one)
   with Pickle's stylesheet:

   ```css
   @import '@pickle-ui/react-native/styles.css';
   ```

   It brings Tailwind, Uniwind, the tokens and the classes Pickle's
   components use, so don't import `tailwindcss` or `uniwind` again.

5. Import it once from the root layout: `import '../global.css';` at the top
   of `src/app/_layout.tsx`.

6. In that layout, add the `SafeAreaListener` and the `PortalHost` that
   [the package's install steps](../../packages/react-native/README.md#install)
   show. `Dialog`, `AlertDialog`, `Popover`, `Menu` and `Autocomplete` don't show without them.

7. In `tsconfig.json`, add `"types": ["expo/types"]` to `compilerOptions`
   (not `customConditions`, which is for this monorepo).
   It declares CSS imports for TypeScript. Without it, `tsc` only passes
   after `expo start` has written the gitignored `expo-env.d.ts`, so CI
   fails on the `global.css` import.

8. Run `npx expo start` once. Metro writes `src/uniwind-types.d.ts`, which
   adds `className` to React Native's types. Commit it as Metro writes it,
   and add it to `.prettierignore`: Uniwind rewrites the file whenever its
   content differs, so a formatter would dirty it on every start.

9. Copy `src/brands.ts`, `src/projects.ts`, `src/components` and `src/app`
   for the full screen. Its text uses Nunito: run
   `npx expo install @expo-google-fonts/nunito`, and add the `@theme` block of
   this folder's `src/global.css` to yours.

## Things that differ from the web

- **Token overrides** go inside `@variant light` and `@variant dark` blocks,
  not `:root` and `.dark`: Uniwind ignores the `.dark` selector, and each
  theme must declare the same variables. See `src/global.css`.
- **Runtime brands** come from `createTheme`, as on the web, but apply
  through `ScopedVariables` on a subtree; wrap the root layout to rebrand the
  whole app, or call `Uniwind.updateCSSVariables(theme, vars)` to change a
  theme globally. Its `oklch()` values only resolve through utilities such as
  `bg-primary`, not in a `style` prop, so the swatches draw with the tokens.
- **Fonts**: `--font-sans` names one family, not a stack, and expo-font
  loads its faces under that name (`useFonts` in `src/app/_layout.tsx`, or
  its config plugin in a development build). Each text's weight then picks
  its face. See `src/global.css`.
- **Props that take a color**, not a className, read the token with
  `useColorToken('primary')` from `@pickle-ui/react-native`, which returns
  `undefined` instead of the string `"undefined"` when a token doesn't exist.
