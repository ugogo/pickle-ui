---
name: pickle-ui-react-native
description: Builds Expo app interfaces with @pickle-ui/react-native, Pickle UI's React Native components styled with tokens through Uniwind. Covers setup, choosing and composing components, forms with React Hook Form, runtime theming with createTheme, and the places native differs from @pickle-ui/react. Use whenever a project has @pickle-ui/react-native installed or the user mentions Pickle UI in a mobile app.
---

# Build with @pickle-ui/react-native

## Read first

The docs for the installed version ship in the package:

- `node_modules/@pickle-ui/react-native/README.md` is the index: setup, every export with its props and variant values, where native differs from the web, and theming. Read it first.
- `node_modules/@pickle-ui/react-native/src/components/<Name>.tsx` (`src/components/form/<Name>.tsx` for form controls) holds a component's parts and props.
- `<Name>.stories.tsx` next to it shows the component composed as intended. Copy its shape.
- Don't read the compiled JavaScript in `dist/*.js`. The sources above and the `.d.ts` types are the API.

If the package isn't installed yet, follow the README's "Use Pickle UI" section.

## Rules

- **Check the export exists.** This package has fewer components than `@pickle-ui/react`. A web component missing from the README's exports table (`Dialog`, `Menu`, `Select`, …) isn't available here.
- **Import from the subpath**: `import { Card } from '@pickle-ui/react-native/card'`. Exports are named, never default.
- **Reach parts through the component**: `<Card.Title>`, never `CardTitle`.
- **Props are React Native's**: each component takes the props of the element it renders (`onPress`, `accessibilityLabel`, …) plus `className`, merged last. There is no `render` prop and no `data-*` attribute.
- **Text goes in Pickle's `Text`** with a `variant`, not React Native's `Text`, so the type scale and `--font-sans` apply.
- **Icon-only buttons** need an `icon*` size and an `accessibilityLabel`. Icons don't inherit the label's color: pass one with `useColorToken`.
- **Checkbox and `RadioGroup.Item`** take a `label` prop instead of a separate label element.
- **Forms**: pass `useForm()`'s return to `<Form form={form} onSubmit={…}>`, wrap each control in `Form.Field`, and use the bound controls (`Form.Input`, `Form.Checkbox`, …). `Form.Button` submits. Fields take `invalid` and `disabled` props.
- **Style with token classes** such as `bg-primary`. Token values are `oklch()`, which a `style` prop can't read.
- **Import only `@pickle-ui/react-native/styles.css`** in the app's global stylesheet. It already brings Tailwind and Uniwind.
- **Brand colors** come from `createTheme` in `@pickle-ui/react-native/theme`, applied with Uniwind's `ScopedVariables`.

## When you're done

1. Typecheck and run the project's tests.
2. Report each command you ran with its result, and anything the README or types got wrong or left out.

When a component does something its README entry or types say it won't, work around it, then offer once to report it on https://github.com/ugogo/pickle-ui/issues. Show the issue to the user and file it only after a yes.
