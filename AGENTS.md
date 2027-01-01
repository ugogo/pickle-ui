# AGENTS.md

Guidance for AI agents (and humans) working in this repository.

## Follow these rules

**Never bypass a rule in this file on your own.** A rule you find worse, slower or unfit for the case still applies.

- Before you write code, read the sections that cover it and a sibling component, and copy their patterns. A pattern the repo doesn't have yet is a deviation too.
- Deviate only in extreme necessity: the rule can't be followed, or following it breaks something. Stop and ask the user first, with the rule, the reason and the cost of following it. Without a yes, follow the rule.
- A comment in the code or a line in the PR never replaces that yes.
- Before you push, check the diff against this file rule by rule, not only what looks odd.

## Project

**pickle-ui** is a design system published as a pnpm monorepo. Each package lives in `packages/<name>`; the workspace root only holds shared tooling (oxlint, oxfmt, Husky, lint-staged) and CI.

| Folder                  | npm package               | Contents                                                                                                                                                                                                                                                                              |
| ----------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/react`        | `@pickle-ui/react`        | React components for the web, built with [Base UI](https://base-ui.com), [shadcn/ui](https://ui.shadcn.com), [Tailwind CSS](https://tailwindcss.com) (v4), and [reui](https://github.com/reui/reui).                                                                                  |
| `packages/react-native` | `@pickle-ui/react-native` | React Native components for Expo apps, styled with the tokens through [Uniwind](https://uniwind.dev).                                                                                                                                                                                 |
| `packages/core`         | `@pickle-ui/core`         | What both component packages share. Design tokens (colors, radii, type scale) as Tailwind CSS v4 theme variables: `native.css`, `radius.css`, `typography.css` and `motion.css`. Apps never import it. Code: `createTheme` in `src/theme.ts`, the components' styles in `src/styles`. |

`examples/` holds private workspace apps that consume the packages like a user would: `examples/web` (Vite, `@pickle-ui/react`) and `examples/mobile` (Expo, Uniwind, `@pickle-ui/react-native`).

- Before writing UI there, read the package's guide, as an app's agent would: `packages/react/skills/pickle-ui-react/SKILL.md`, or `packages/react-native/skills/pickle-ui-react-native/SKILL.md` for the mobile one.
- They depend on `workspace:*`, never ship, and need no changeset.
- Start them with `pnpm example:web` and `pnpm example:mobile`.
- They read both packages through the `@pickle-ui/source` export condition (`resolve.conditions` in Vite, `resolver.unstable_conditionNames` in Metro, `customConditions` in each tsconfig), so they run and type-check against `src` with no build.
- A change that renames or removes something they use updates them in the same PR.
- A new customization technique worth copying is shown there with a `Customization N` comment.

In `@pickle-ui/react`, exported components live in `src/components`, private helpers in `src/components/helpers`, shared styles in `src/components/styles`, `cn` and other utilities in `src/lib`, and each exported component ships a `*.stories.tsx` for Storybook. Paths in the sections below are relative to `packages/react`.

`@pickle-ui/react-native` follows the same layout (`src/components`, `src/entries`, `src/index.ts`, a `*.test.tsx` per component) and the Public API and Component API rules below where React Native allows: no Base UI, no `render` prop, and no `data-*` attributes but the states a [shared variant](#shared-styling) draws.

- **Platform:** Expo only, built on React Native primitives, styled with token utilities through Uniwind's `className`. No `.web.tsx` bridges to `@pickle-ui/react`; each package exports its own components.
- **Overlays** (`Dialog`, `AlertDialog`, `Popover`, `Menu`) wrap [`@rn-primitives`](https://rnprimitives.com), the native counterpart of Base UI, and render in the app's `PortalHost`. Their `Trigger` and `Close` are our `Button`, through `asChild`, which stays internal. Its web build runs on Radix, which only Storybook uses. `Autocomplete` renders in the same host through `helpers/anchored-popup.tsx`: their popups measure their trigger once and lay a press catcher over the screen, where a list under a text input has to follow it and leave the keyboard up.
- **A feature for one package:** before adding a component, part, prop or variant to `@pickle-ui/react` or `@pickle-ui/react-native`, ask the user whether the other package gets it in the same PR, also when the other package lacks the whole component.
- **Same parts:** a component has the same parts on both platforms, and the same `tv` slots, named after them. The more parts match, the more styling the [shared `tv`](#shared-styling) holds.
  - When the platforms draw a part differently, keep its slot and adapt the markup: the web joins `Button`'s `base` and `label` slots on one element, React Native puts `label` on the text.
  - Only one platform has a part when the other can't draw it (`Button`'s `highlight` overlay) or lacks the component behind it (`Form.Select`).
- **Parity with the web:** reuse the web component's name, `variant` / `size` / `tone` values, phone dimensions (heights, padding, radii) and text sizes (14px for fields and `md` buttons). Only the web's fields grow to 16px on iPhones, where Safari would zoom into them (`--text-field` in `base.css`).
  - Check a port against the web example at 402px and the iOS simulator side by side.
  - List its props that take names in `test/web-parity.ts`, in `packages/react-native`: the typecheck then fails when a name exists on one platform only.
- **Touch targets:** a control smaller than 44pt reaches 44pt with `hitSlop`, as the web does with its `pointer-coarse` hit area. Two exceptions, where `hitSlop` would overlap the next row: menu and `Autocomplete` rows stay 32pt, as on the web, and labelled radios stop at 28pt, halfway to the next one.
- **Tests:** Jest with `jest-expo` and React Native Testing Library.
- **Stories:** each component ships a `*.stories.tsx` following [Stories](#stories), titled like the web story. It has the web file's examples and `Review` sections, with the same texts, sample content and order of rows and columns, minus what React Native lacks: a prop, a part, hover states, `render`. Change both files together. An example only one platform has goes in `EXCEPTIONS` of the native `src/stories.test.ts`, with its reason, and a text only one has in `TEXT_EXCEPTIONS`. Its `Review` draws with the package's own `src/components/helpers/story.tsx` (same `Layout` / `Section` / `Matrix` as the web one, on React Native primitives). Storybook renders them in the browser through `@storybook/react-native-web-vite` and Uniwind's Vite plugin, which writes `src/uniwind-types.d.ts`; commit that file as Uniwind writes it.
- **Styles:** apps import only `src/styles.css`. It imports `tailwindcss`, `uniwind`, `@pickle-ui/core/native.css` and `./base.css` (the components' `@source`, the type scale and the native font defaults), in that order. Never declare a variable that refers to itself (`--font-sans: var(--font-sans, …)`) in a file native reads: the web resolves it, but Uniwind overflows the call stack.
- **Import order:** keep Tailwind and Uniwind in that file. Uniwind compiles each imported stylesheet on its own to find themes, so a stylesheet that imports the tokens must import both before them, or the `@variant light` / `@variant dark` blocks and Uniwind's `--spacing` utilities fail to compile.
- **Icons:** React Native has no `currentColor`, so an `Icon` part reads the label's color from its parent, through `helpers/icon.tsx`.
- **Fonts:** every component that renders text sets `font-sans` (`font-heading` where the web component does), so an app's `--font-sans` reaches it. With none set, the defaults read an undeclared variable and text keeps the system font.

`@pickle-ui/core` is the source of truth for color values (`packages/core/native.css`), for the radius scale (`packages/core/radius.css`), for the type scale behind `Text` (`packages/core/typography.css`) and for motion (`packages/core/motion.css`). Both packages' `base.css` import `packages/core/base.css`, which brings the last three and the shared styles' classes. A stylesheet both platforms need goes there.

- Its values are Uniwind themes (`@variant light` / `@variant dark`), and every theme must declare the same variables.
- `packages/react/src/theme.css` imports it and defines the `light` and `dark` variants for the web. Never define those variants in `native.css`: Uniwind owns them.
- What only one platform uses (`theme.css`, `themeToCss`) lives in that platform's package.
- Platform-free code both component packages need (names, values, pure functions, the [shared styles](#shared-styling)) lives in `packages/core/src`. It is built to `dist` and read from `src` through the `@pickle-ui/source` condition by the packages' tests, typecheck and Storybooks. Each package re-exports what apps import (`@pickle-ui/react/theme`, `@pickle-ui/react-native/theme`). See [ADR 0001](docs/adr/0001-shared-code-lives-in-tokens.md) and [ADR 0002](docs/adr/0002-components-share-their-styles.md).
- Two tests guard the tokens: core's `src/tokens.test.ts` checks that light and dark declare the same variables, `createTheme`'s included, and React's `src/theme.test.ts` compiles `theme.css` and checks that a utility reads each variable `createTheme` writes.
- A transition uses the motion tokens (`duration-(--duration-normal)`, `ease-out-strong`, `scale-enter`), on native through `helpers/motion.ts`. Add a token only when several components share the new value.

## Tooling

- **Package manager:** pnpm workspaces (use `pnpm`, not `npm`/`yarn`). Run scripts from the repository root; they fan out to every package (`pnpm -r`). Target one package with `pnpm --filter @pickle-ui/react <script>`.
- **Dependencies:** shared lint and format tooling goes in the root `package.json`; anything a package builds, tests or ships with goes in that package's `package.json`.
- **Upgrades:** an upgrade moves dev dependencies and the lockfile freely, but raises a package's `dependencies` range only when its code needs the newer release. Apps that wait a day before installing a new release (pnpm's `minimumReleaseAge`) can't install a version whose minimum shipped the same day.
- **Dev / Storybook:** `pnpm run storybook:web` (Storybook for `@pickle-ui/react` on port 6006), `pnpm run storybook:native` (Storybook for `@pickle-ui/react-native` on port 6007). GitHub Pages serves the web one at the root and the React Native one under `/react-native/`.
- **Typecheck:** `pnpm run typecheck`, with TypeScript 7.
- **Build packages:** `pnpm run build`.

## Releases

Releases use [Changesets](https://changesets.dev) and the `Release` workflow (`.github/workflows/release.yml`), which runs on every push to `main`.

- **Every PR that changes a published package adds a changeset**: run `pnpm changeset`, pick the bump and write one changelog line, then commit the generated `.changeset/*.md`. Docs, CI or tooling-only PRs don't need one.
- **Each package has its own version.**
  - A change to `@pickle-ui/core` also releases `@pickle-ui/react` and `@pickle-ui/react-native` with a patch bump, because they pin the exact core version they were published with (`updateInternalDependencies` in `.changeset/config.json`).
  - A change to `@pickle-ui/react` or `@pickle-ui/react-native` alone leaves the other packages untouched.
  - Add the changeset to the package you changed; Changesets bumps the dependents.
  - A shared style that changes how a component looks also gets a changeset line for `@pickle-ui/react` and `@pickle-ui/react-native`: apps read those changelogs, not the core one.
- **The repo is in `beta` pre-release mode** (`.changeset/pre.json`), so every release is `x.y.z-beta.n` on the `beta` dist-tag. Leave it with `pnpm changeset pre exit` only when the user asks for a stable release.
- **On `main`, the workflow opens or updates a "Version Packages" PR** while changesets are pending. When a user asks for a release, merge that PR (`gh pr merge <n>`) and monitor the run with `gh run watch --exit-status`. Merging it publishes the packages, pushes the tags (`@pickle-ui/react@<version>`) and creates the GitHub Releases.
- **Never publish or version locally**: no `changeset publish`, `changeset version`, `npm publish` or `pnpm publish`.
- **npm Trusted Publishing** must be configured once per published package (`@pickle-ui/core`, `@pickle-ui/react`, `@pickle-ui/react-native`) for the `ugogo/pickle-ui` repository and `.github/workflows/release.yml`. npm only accepts that configuration for a package that already exists, so a new package is published once by hand first. Do not add an npm token to repository secrets.
- **Permissions**: keep `id-token: write` on the `publish` job only. The `version` job needs `contents: write` and `pull-requests: write`, and the repository setting "Allow GitHub Actions to create and approve pull requests" must stay on.
- **Pre-releases don't move `latest`**: after each beta, the user moves it by hand with `npm dist-tag add`, until the first stable release.

## Component layout

- **File names**: kebab-case, for components and hooks too: `checkbox-cards.tsx` holds `CheckboxCards`. oxlint checks it.
- **Exported components**: one top-level file per component in `src/components` (e.g. `button.tsx`, `card.tsx`), each with a co-located `*.stories.tsx` for Storybook and a `*.test.tsx`.
- **Form components**: form controls (e.g. `input.tsx`, `select.tsx`, `checkbox.tsx`) and the React Hook Form bindings (`form.tsx`, `form-input.tsx`, …) live in `src/components/form`, with stories titled `Forms/<Name>`.
- **Layout components**: `Flex`, `Grid`, `XStack` and `YStack` live in `src/components/layout`, with stories titled `Layout/<Name>`. Their subpaths don't change (`@pickle-ui/react/flex`).
- **Subpath entries**: each exported component gets a `src/entries/<kebab-name>.ts` exporting it and its types, so consumers can import `@pickle-ui/react/<kebab-name>`. `src/index.ts` only re-exports every entry (`export * from './entries/<kebab-name>'`).
- **Helpers**: private components, functions and Storybook-only utilities belong in `src/components/helpers` (e.g. `separate.tsx`). Name a Storybook-only file `story*.tsx`: the build leaves those out. oxlint stops `src/index.ts` and the entries from importing `helpers` or `styles`.
- **Implementation modules**: a large component may keep its implementation in a separate file next to its facade (e.g. `form/color-picker-primitive.tsx` behind `form/color-picker.tsx`). Only the facade is public; the implementation module is never exported from `src/index.ts` or an entry.
- **Shared parts**: a part one component owns and another builds on stays in the owner's module as a named export, never in its entry (`Drawer` → `BottomSheet`, `Popover` → `ColorPicker`). Share components within a family built on one Base UI primitive; across primitives, share styles.
- **Shared styles** (web): a look several web components use lives in `src/components/styles/<family>.ts`, never elsewhere in `src`: Tailwind only scans `components`.
  - What native draws too comes from the family's [shared `tv`](#shared-styling) (`popupStyles`, `fieldStyles`, `dialogStyles`, `optionCardStyles`). The web file adds the rest, as native's `src/components/helpers/<family>.ts` does.
  - Each file exports one object named after the family, its keys named after parts (`field.label`, `popup.item`, `touch.target`).
  - A key is `cn(…)`: oxlint doesn't check bare strings and arrays. A component puts it in a slot of its own `tv` (`trigger: [field.frame, …]`). A family whose props or state pick classes is a `tv` itself (`popup`, `dialog`, `optionCard`, React Native's `field`).
  - A state the DOM or Base UI sets (focus, `aria-invalid`, `data-disabled`) is a selector, never a variant, except in the [shared `tv`](#shared-styling). One that several components read through `:has()` or a sibling is a `@custom-variant` in `base.css`.
  - Keep a look with one user in its component, and repeat one or two classes rather than share them.
- Stories and components import helpers from `./helpers/…` (`../helpers/…` from `src/components/form` and `src/components/layout`).
- Imports inside `src` are relative, never the `@/` alias: the examples compile `src` directly, where the alias doesn't resolve. oxlint rejects `@/` imports there; convert the ones the `shadcn` CLI writes (its `components.json` aliases still read `paths` in `tsconfig.json`).

## Public API

`src/index.ts` and `src/entries/*.ts` are the public API. Everything they export is a promise kept until the next major, so they stay small and uniform.

- **One value per component**: the compound itself (`Popover`, `Card`, `InputGroup`). Parts are reached through it (`Popover.Trigger`) and never exported under parallel names (`PopoverTrigger`, `GroupRoot`). Component modules may export parts for reuse inside the library; the public files do not re-export them.
- **Variants**: `tv` definitions stay private, except `textVariants`. To put a component's look on another element, use its `render` prop.
- **Types**: export `<Name>Props` for the root and `<Name><Part>Props` for each part (`PopoverTriggerProps`), nothing else. The root type is always `<Name>Props`, never `<Name>RootProps`; `<Name>RootProps` is reserved for an explicit `.Root` part (`ScrollArea.Root`).
- **No primitive re-exports**: do not re-export Base UI primitives or a lower-level copy of a component (no `SliderPrimitive`, no `ColorPickerPrimitive`). Consumers who need the headless layer import Base UI directly.
- **Entries are the source of truth**: a component's public names are written once, in its entry; `src/index.ts` re-exports each entry and nothing else. Keep exports sorted alphabetically.
- `src/public-api.test.ts` checks these rules; extend its allowlist only for a new library helper.

## Component API

- Use [Base UI](https://base-ui.com) for headless component primitives. Do not introduce new `radix-ui` imports or dependencies; if generated code uses Radix primitives, convert it to Base UI before committing.
- **coss ui is the reference** for behavior, structure and accessibility on the web. Read the `coss` skill's guide for a component before you build or change it.
  - The API style stays ours: compounds, `tv` and the part vocabulary below.
  - A deviation has its reason in a one-line comment next to the code.
- **Compound components**:
  - Build each part as a plain function (`PopoverTrigger`), then attach them with `const Popover = Object.assign(PopoverRoot, { Trigger: PopoverTrigger, … })`, parts sorted alphabetically.
  - The root is callable (`<Popover>`), never `Popover.Root`. The exception is a facade that renders several parts itself (`ScrollArea`), where `.Root` exposes the bare root.
  - An imperative component with nothing to render in place (`Toast`) is a plain object grouping its `Provider` and the ways to reach it (`manager`, `useToast`).
- **Part vocabulary**: reuse these names before inventing new ones: `Trigger`, `Content` (the popup, including its portal and positioner), `Header`, `Title`, `Description`, `Panel` (an overlay's scrolling body, between `Header` and `Footer`), `Footer`, `Close`, `Action`, `Item`, `Group`, `GroupLabel`, `Separator`, `Label`, `Value`, `Icon`, `Indicator`. Follow Base UI's part names when a part wraps a Base UI part of the same role.
- **Composition**:
  - Change the rendered element with Base UI's `render` prop (`<Button render={<a href="/docs" />}>`). Do not add `asChild`.
  - `Text`, `Flex`, `Grid`, `XStack` and `YStack` keep their `as` prop, which only swaps the tag name.
  - Parts built on Base UI get `render` for free. Plain parts that need it use `useRender` with `mergeProps` from `@base-ui/react`.
- **Props**: each part takes the props of the element or Base UI part it renders (`React.ComponentProps<'div'>`, `React.ComponentProps<typeof PopoverPrimitive.Trigger>`) plus its own, and spreads the rest onto it. `ref` is a regular prop; never use `forwardRef`. State props follow Base UI's names: `open` / `defaultOpen` / `onOpenChange`, `value` / `defaultValue` / `onValueChange`, `disabled`.
- **Prop names**: destructure props in the declaration, never into a new variable, and never rename one to `<name>Prop`. A prop whose name the part gives to a derived value stays in the rest, `props`, and is read as `props.<name>`; a hook takes `props` and reads it the same way. A prop that must stay out of the spread keeps its name, and the derived value gets another (`isChecked`).
- **Conditions**: name a condition in a `const` when the part tests it twice, or converts it with `Boolean` and tests it again (`const isLabelled = Boolean(label)`).
- **Booleans**: a boolean variable starts with `is` or `has` (`isDisabled`, `hasCloseButton`), whether it holds a condition, a context or a state. A state's setter leaves the prefix out: `const [isOpen, setOpen] = useState(false)`. Props, `tv` variants and the fields of an object keep their names (`open`, `disabled`). A variant for something a part contains is named `has…` too: `styles.header({ hasCloseButton })`.
- **Context**: read each context with `use` into its own `const` at the top of the part (`const hostName = use(PortalHostNameContext)`), never inline in JSX, a condition or another call.
- **Styling**:
  - Every part renders `data-slot="<component>-<part>"` in kebab case (`popover-trigger`; the root is just `popover`) and merges `className` last.
    - Slots are for apps, to style a part, and for debugging. Never style through one ourselves (`data-[slot=…]:`, `[data-slot=…]`), in `src` or `base.css`. `src/slots.test.ts` checks it.
    - A part that depends on another one uses the layout, a CSS variable, a role or a state first. Failing that, mark the other part with a `group/<name>` class and read it through a `@custom-variant` in `base.css` (`group/panel` and `holds-panel:`).
  - A component's classes live in one `tv` from `lib/tv`, above its parts, on web and native, with a slot per part, even for a single one. The outer one is `base`, the name `tv` gives it. Only one or two classes on an unnamed element stay inline.
    - Call it once at the top of the module (`const styles = card()`), then `cn(styles.header(), className)` in each part. The slot call takes only the variants that part reads: `cn(styles.popup({ size }), className)`. Never pass it `className`: `tv` rejects the function a Base UI part accepts.
    - Without slots, `tv` returns a string. Only `textVariants`, native `Text` and the layout components (`Flex`, web `Grid`, which extend `layout`) do.
    - Join two slots on one element the same way: `cn(styles.base(), styles.label(), className)`.
    - A class a prop or state turns on is a variant, not a condition in `cn`. An omitted boolean variant gets its `false` classes.
    - Later variants win, in the order oxlint sorts their names. `className` wins over all of them.
    - oxlint doesn't check the classes of a slot in `compoundVariants`.
  - Style states through Base UI's data attributes (`data-open`, `data-disabled`, `data-side`), not props, unless the [shared `tv`](#shared-styling) holds them.
  - A disabled part fades with `opacity-disabled`, on web and native, behind the selector or variant that fits it (`disabled:`, `data-disabled:`, `field-disabled:`). Never write the number: `packages/core/base.css` holds it.
  - Keyboard focus is the one outline `base.css` draws on every `:focus-visible`, red on `aria-invalid`. A part whose focus sits on an input inside it draws it with `has-focus-visible:focus-outline` (`field-focus:` for a field frame). Add no other focus style, and no `outline-none` on a part that takes focus.
  - `Button`, `Badge`, `Menu` and `InputGroup` style icons through their `Icon` part, never through `[&_svg]` classes. The other components style a plain SVG child.
  - Write sizes from the scale (`h-2.25`, never `h-[9px]`; `text-field`, never `text-[14px]`). A `calc()` and the stroke of a drawn icon (`border-b-[1.5px]`) have no scale value.
  - Never force a class with `!`. When a library's own style wins over it, set a `style`.
  - A class string stays under 80 characters. Split a longer one into an array (`tv` and `cn` take arrays), one string per variant or concern: layout, then states (`focus-visible:`, `disabled:`), then descendants (`[&_svg]:`). oxlint rejects longer strings, unknown classes and classes that conflict on one element.
  - Visual variants are `variant` and `size` props. The part renders each one's resolved value, default included, as `data-<prop>` (`data-variant="default"`, `data-size="md"`, `data-truncate=""` for a boolean) so consumers can target it in CSS.
  - Set the default in the destructured props (`size = 'md'`) so the classes and the attribute agree. `null` is not a variant value.
  - `data-size` only holds a name from the size scale (`xs`, `sm`, `md`, `lg`, `xl`; default `md`), never a number.
  - Font weight follows what the text does, on web and native:
    - **400** (the default, no class): text you read: body, descriptions, values, table cells, error messages, tooltips.
    - **500** (`font-medium`): text you act on or that names something: buttons, tabs, items, chips, badges, labels, group labels, table headers, a compact part's or an overlay's title (`Alert.Title`, `Toast.Title`, `Dialog.Title`, `Drawer.Title`).
    - **600** (`font-semibold`): headings, through `Text`'s `h1`–`h4` or a title that is one (`Card.Title`).
    - Never set 500 on running text: a font without that weight falls back to 400 or 700 on Android.
  - `className` styles the element a part renders. An element it renders inside, which has no part of its own, is styled through `classNames`, keyed by slot (`classNames={{ label: '…' }}`). Never add a `<slot>ClassName` prop.
    - On the web, `classNames` is only for a facade that renders several nested parts from one set of props (`Slider`, `ScrollArea`, `Table`). Elsewhere consumers reach a part from `className`, through its `data-slot` (`*:data-[slot=switch-thumb]:bg-info`). React Native has no such selector, so every component there takes `classNames`.
    - Uniwind's own props keep their names: `contentContainerClassName` on a part that scrolls.
- **Overlays** (Popover, Dialog, Menu, Tooltip…): `Content` owns the portal, the positioner or backdrop, and the popup, so consumers write `<X.Content>` and nothing else. It accepts the positioner's `side`, `align`, `sideOffset` and `alignOffset` with the library's defaults.
- **`'use client'`**: add it only to modules that call hooks, create context, attach event handlers, or pass Base UI a `className` function. Server Components are not a constraint for now: never keep a state out of the [shared `tv`](#shared-styling) to stay server-safe.
- **Accessibility**: icon-only controls require an accessible name (`aria-label`); text visible only to screen readers is part of the component, not left to the consumer. Built-in strings are English defaults that a prop can replace (a `closeLabel` prop, the `aria-label` of a status), so apps in other languages never fork a component.
- Use the shared `Text` component for headings and text content in exported components and Storybook stories instead of raw typography elements such as `h1`–`h6`, `p`, and `span`.

### Shared styling

A component on both platforms declares its look once, in `packages/core/src/styles/<kebab-name>.ts`. `Spinner` has no shared file: its two versions have no class in common.

- A class goes in the shared `tv` unless one platform can't draw it: `hover:`, `data-*`, transitions and inner shadows on the web, `font-sans` on native labels.
- A state both platforms draw is a variant (`Tabs`' `selected`, `disabled`), not a `data-*` class. The elements keep the attributes, for inspection: native sets the ones Base UI does. The web reads it in Base UI's `className` function: `className={cn(({ active }: TabsPrimitive.Tab.State) => styles.tab({ selected: active }), className)}`.
- `aria-invalid`, and the states of a text field's frame, stay selectors on the web: an app sets the first as an attribute, and the frame reads its input with `:has()`. React Native repeats those looks as variants.
- A `title` or `description` slot states its whole text style: size, weight, color. The part passes no `variant` or `tone` to `Text` for its look, so a native title sets its `header` role itself. `Card` is the exception: its parts take `Text`'s props.
- Each package extends it: `const button = tv({ extend: buttonStyles, slots: { … }, variants: { … } })`. An extension only adds: it never overrides or repeats a shared class.
- Variants only the shared `tv` has come after the extension's own, so they win over them. A state that must win, such as native `RadioGroup`'s `invalid` over `checked`, goes in `compoundVariants`, which come last.
- Keep web-only classes out of the shared file. Uniwind compiles every class in it, so they would grow the stylesheet of every native app.
- `@pickle-ui/core/styles/*` is internal: no entry re-exports it.

## Stories

Storybook is the documentation for people: each component's docs page is generated from its JSDoc and its stories. A story file holds two kinds of story, for two readers. `src/stories.test.ts` checks their titles, number, order, and the shape of `Review`.

These rules win over `/write-stories`, which asks for one story per state. Here each thing worth showing has one place:

| It is                                                            | It goes in                                   |
| ---------------------------------------------------------------- | -------------------------------------------- |
| A part most consumers use                                        | `Default`                                    |
| A prop value, a state or an optional part that changes the look  | A cell of a matrix in `Review`               |
| Code a consumer writes differently                               | An example of its own                        |
| Overflow, very long content, nesting, right to left, a hit area  | `Edge cases` in `Review`                     |
| Behavior with nothing to look at: a callback, keyboard, a submit | `<name>.test.tsx`                            |
| Several components working together                              | A story in `src/recipes/recipes.stories.tsx` |

Models to copy: `Alert` (one example, one matrix), `Dialog` (an overlay drawn open), `form/checkbox` (a form control: `Default`, `Controlled`, `InForm`), `layout/flex` (a layout component).

- **Titles** are `<Group>/<Name>`, the group by purpose: `Actions`, `Forms`, `Layout`, `Content`, `Overlays`, `Feedback`. The guides (`.storybook/*.mdx`) and `Recipes` sit above them.
- **The docs page** opens with the JSDoc on the exported component (on `const X = Object.assign(…)` for a compound): one line on what it is for. An example whose name doesn't say when to write it gets a JSDoc that does. A compound's meta lists its parts in `subcomponents`, so the props table shows them.
- **Examples** come first, `Default` before the others. Each is code a consumer would copy.
  - `Default` is the full composition: every part most consumers use.
  - Another example exists only when the consumer writes different code: state they hold (`Controlled`), another element (`AsLink`), a component around it (`InForm`), parts `Default` has no place for (`Menu`'s submenu).
  - Names are plain and mean the same on both platforms: `Default`, `Controlled`, `InForm`, `AsLink`, then what differs.
  - `Default` minus a part, or with one prop changed, is not an example. The matrix shows it.
  - `Controlled` exists only when something outside the component reads or writes the state. A form control with a `Form` binding has `InForm`.
  - A file has four at most, and one is often enough.
  - They are the examples of record: `src` ships, and the agent skills send consumers to them.
  - Sample content is product copy ("Six people can edit this project."), in examples and in `Review`, never documentation: no text says how the component animates, closes, scrolls or which part does what. That goes in the JSDoc, which feeds the docs page.
  - Write the JSX out in `render`, with the public API only and realistic content. No `Story.*`, no helper component, no module-level data: the example reads on its own.
  - The exception is an example about a component of the consumer's own (`Select`'s `CustomItems`): that component sits right above it.
  - State lives in the render function: `render: () => { const [isOpen, setOpen] = React.useState(false); … }`.
  - A component without parts writes `Default` with `args`, so Controls drive it.
- **`Review`** comes last, with `tags: ['!autodocs']` so the docs page leaves it out. It is the page for visual review and visual regression, and has one shape in every file.
  - It is a `Story.Layout` with a `max-w-5xl` or `max-w-6xl` width, and sets `parameters: { layout: 'fullscreen' }`. The meta sets no layout.
  - Its sections are `Variants and states`, `Sizes` and `Edge cases`, in that order, each optional. A section holds one or more `Story.Matrix`, titled when there are several.
  - A matrix takes `<THING>_COLUMNS` and `<THING>_ROWS` constants and a `…Cell` component. Write the constants as literal arrays, never in the JSX: the test counts their items. An item gets a `description` only when its label doesn't name the prop value it draws. It gives that value (`max-w-sm`, `The default`), never an explanation. It never names the tool that forces a state (`pseudo-hover`), nor a prop the other platform spells differently (`aria-invalid`).
  - A matrix compares what changes the look (the values of a prop, states, optional parts) in six columns and nine rows at most. A long scale (`gap`, `columns`) shows two or three values, never the scale.
  - Everything shows, forced: overlays drawn open in a `Story.Frame` (`portalProps={{ container }}`), hover, focus and pressed through `storybook-addon-pseudo-states` (`pseudo-hover`, `pseudo-focus-visible`, `pseudo-active`). Native forces pressed and focus only.
  - It draws the same picture every run: no current date, random value, network image or running animation. Pictures come from `.storybook/public`.
  - Each case shows once. `Edge cases` never repeats a matrix cell, and two matrices never share both axes: merge them, with the second comparison as extra rows (`Checkbox`'s `With a label`).
  - A cell differs from its neighbors in the one value its row and column name. Rows or columns that draw the same thing merge into one.
  - A component with nothing to compare in a matrix has no `Review` (`Table`). Neither has one whose matrix another component's `Review` already draws (`XStack` and `YStack` after `Flex`).
- Stories have no `play` function.

## Adding a component

1. `src/components/<name>.tsx` (`src/components/form/<name>.tsx` for a form control, `src/components/layout/<name>.tsx` for a layout component) following the Component API above, with a one-line JSDoc on the exported component. A component on both platforms starts from its [shared styles](#shared-styling).
2. `<name>.stories.tsx` following [Stories](#stories), copied from the closest model named there or from a sibling (`Drawer` for a sheet, `Popover` for a popup). Start with `Default` and one matrix, and add an example or a section only for what the table there sends to one; and `<name>.test.tsx` covering roles, the compound parts and any behavior the wrapper adds.
3. Export the compound and its prop types from `src/entries/<kebab-name>.ts`, and add `export * from './entries/<kebab-name>'` to `src/index.ts`.
4. A form control that React Hook Form should drive also gets a `form-<name>.tsx` binding attached to `Form`.
5. Add its row to the table in `skills/<skill>/references/components.md`: subpath, parts, variants and sizes. `src/agent-skill.test.ts` checks the parts.
6. `pnpm run typecheck`, `pnpm run lint`, `pnpm run test` and `pnpm run build` pass.

## Stability

- Adding a component, a part, a prop or a variant is a minor release. Renaming or removing any of them, changing a default, or changing a `data-slot` value is breaking.
- Before removing something, deprecate it in a minor release with a JSDoc `@deprecated` tag that names the replacement, and remove it in the next major.
- Consumers style through `className`, `data-slot` and the variant data attributes (`data-variant`, `data-size`, …), so treat their values as public API.

## Writing

Docs and code comments follow `.agents/skills/deslop/SKILL.md`: the point first, one fact per sentence, nothing the code or another doc already says.

## Commit convention

This repo follows [Conventional Commits](https://www.conventionalcommits.org/). Every commit subject must be:

```
<type>(<optional scope>): <description>
```

**Types:**

| Type       | Use for                                                 |
| ---------- | ------------------------------------------------------- |
| `feat`     | A new feature (e.g. a new component)                    |
| `fix`      | A bug fix                                               |
| `docs`     | Documentation only                                      |
| `style`    | Formatting / whitespace, no code-meaning change         |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `perf`     | Performance improvement                                 |
| `test`     | Adding or updating tests / stories                      |
| `build`    | Build system or dependency changes                      |
| `ci`       | CI configuration                                        |
| `chore`    | Maintenance, scaffolding, tooling                       |

**Rules:**

- Subject in the imperative mood, lowercase, no trailing period (e.g. `feat: add Button component`, not `Added Button.`).
- Keep the subject ≤ ~72 characters; put detail in the body.
- Use a scope when it adds clarity: `feat(button): add ghost variant`.
- Breaking changes: add `!` after the type/scope (`feat!:`) and/or a `BREAKING CHANGE:` footer.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project. [Stories](#stories) decides which stories the file has and wins where the two disagree.
3. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
