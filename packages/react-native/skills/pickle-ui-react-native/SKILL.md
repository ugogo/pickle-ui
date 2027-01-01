---
name: pickle-ui-react-native
description: Builds Expo app interfaces with @pickle-ui/react-native, Pickle UI's React Native components styled with tokens through Uniwind. Covers setup, choosing and composing components, forms with React Hook Form, runtime theming with createTheme, and the places native differs from @pickle-ui/react. Use whenever a project has @pickle-ui/react-native installed or the user mentions Pickle UI in a mobile app.
---

# Build with @pickle-ui/react-native

The package documents its installed version. Paths below start at `node_modules/@pickle-ui/react-native`.

## Steps

1. **Check the setup.** The app's global stylesheet imports `@pickle-ui/react-native/styles.css`, `metro.config.js` wraps its config in `withUniwindConfig`, and the root layout renders a `PortalHost` after its screens and passes the safe area to `Uniwind.updateInsets`. If any is missing, apply all of `README.md` § Install.
2. **Pick the components** from the table of `skills/pickle-ui-react-native/references/components.md`. It lists every export with its subpath, parts, props and variant values. A web component missing from it (`Select`, `Toast`, `Tooltip`, …) doesn't exist here: build it from the exports and token classes.
3. **Read the list under that table** for each component you use: it says where native differs from the web. `references/theming.md` covers token overrides and brand colors.
4. **Read each component's examples**: `src/components/<name>.stories.tsx`, named like the component's subpath (`form/<name>` for a form control, `layout/<name>` for `Flex`, `Grid` and the stacks). Start at `export const Default`: every story from there to `Review` is a composition to copy, and the code above it serves `Review`. `src/recipes/recipes.stories.tsx` holds compositions of several components. Stories import from `./<name>`: in an app, import from the subpath.
5. **Read the source for a prop the stories don't show**: `<name>.tsx` beside the stories.
6. **Write the UI** by the [rules](#rules).
7. **Typecheck and run the project's tests.** You are done when both pass and every rule holds for the code you wrote.

`Review`, the last story of most files, is the library's review page. It draws with `helpers/story`, which the package doesn't export: leave it.

## Rules

- **Import from the subpath**: `import { Card } from '@pickle-ui/react-native/card'`. Exports are named.
- **Reach parts through the component**: `<Card.Title>`.
- **Props are React Native's**: each component takes the props of the element it renders (`onPress`, `accessibilityLabel`, …) plus `className`, merged last. The web's `render` prop and `data-*` attributes don't exist here.
- **Text goes in Pickle's `Text`** with a `variant`, in place of React Native's `Text`, so the type scale and `--font-sans` apply.
- **A button holding only an icon** takes an `icon*` size and an `accessibilityLabel`.
- **Icons go in the parent's `Icon` part**: `<Button.Icon icon={IconPlus} />`, and the same on `Toggle`, `Badge`, `Menu` and `InputGroup`. It gives them the label's color, which native icons don't inherit.
- **`Checkbox` and `RadioGroup.Item`** take a `label` prop.
- **Bind forms with `Form`**: pass `useForm()`'s return to `<Form form={form} onSubmit={…}>`, wrap each control in `Form.Field`, and use the bound controls (`Form.Input`, `Form.Checkbox`, …). `Form.Button` submits. Fields take `invalid` and `disabled` props.
- **Style with token classes** such as `bg-primary`. Token values are `oklch()`, which a `style` prop can't read.
- **Import only `@pickle-ui/react-native/styles.css`** in the app's global stylesheet. It already brings Tailwind and Uniwind.
- **Brand colors** come from `createTheme` in `@pickle-ui/react-native/theme`, applied with Uniwind's `ScopedVariables`.

## Report

Report each command you ran with its result, and anything the references or the types got wrong or left out.

When a component does something its reference entry or types say it won't, work around it, then offer once to report it on https://github.com/ugogo/pickle-ui/issues. Show the issue to the user and file it only after a yes.
