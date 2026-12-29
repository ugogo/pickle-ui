# @pickle-ui/react

Pickle UI's React components for the web, built with Base UI and Tailwind CSS v4.

| Section                                   | Read it to                                       |
| ----------------------------------------- | ------------------------------------------------ |
| [Install](#install)                       | Add the package, the stylesheet and the fonts.   |
| [Documentation](#documentation)           | Find the guides, the examples and the reference. |
| [Use with AI agents](#use-with-ai-agents) | Point your agent at the skill the package ships. |
| [Upgrading from 0.x](#upgrading-from-0x)  | Rename what version 1.0 changed.                 |

## Install

Install Pickle with its peer dependencies. React Hook Form is only used by
the `Form` components, but it is declared as a peer so your package manager
expects it:

```bash
pnpm add @pickle-ui/react tailwindcss react-hook-form
```

Pickle requires Tailwind CSS v4.3 or later and React 19. Set Tailwind up for your
bundler first, with
[its installation guide](https://tailwindcss.com/docs/installation): Pickle
adds no build step of its own.

### Stylesheet

Import Tailwind, then Pickle, in your application stylesheet, `app.css`:

```css
@import 'tailwindcss';
@import '@pickle-ui/react/styles.css';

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

- `relative` on `body` anchors the dialog and drawer backdrops. On iOS 26
  Safari they are positioned absolutely, as a fixed backdrop leaves a gap under
  the toolbar.
- `isolate` on the element your app renders into (`#root` here) makes it a
  stacking context. Popups render at the end of `body`, so they paint above a
  `z-index` anywhere in the app.
- Pickle needs no entry in your Tailwind `@source` list. The stylesheet declares
  its own component sources.

### Providers

Toasts need one `Toast.Provider` near the root of the app, as in the
[`Toast` examples](https://ugogo.github.io/pickle-ui/?path=/docs/feedback-toast--docs). No other component needs a provider.

### Fonts

Pickle uses Tailwind's system font stacks, as its Storybook does. To use your
own font, load its weights 400, 500 and 600, then name it in `app.css`:

```css
@theme {
  --font-sans: 'Your Font', ui-sans-serif, system-ui, sans-serif;
}
```

Headings follow `--font-sans` until you set `--font-heading`. Inline code uses
`--font-mono`.

### Viewport on iOS

Fields use 14px text, and iOS Safari zooms into a focused field below 16px. To
avoid it, add `maximum-scale=1` to your viewport meta tag; pinch zoom still
works on iOS:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
```

## Documentation

The [Storybook](https://ugogo.github.io/pickle-ui/) is the documentation. It
opens on these guides:

- **Getting started**: this install, then the rules every component follows.
- **Theming**: dark mode, tokens, brand colors, `className` and `data-slot`.
- **Recipes**: several components working together, such as a form in a dialog.

Each component has a page: what it is for, its examples with their code, and its
props. The same reference ships in the package, for agents and offline reading:

| File                                                                 | Holds                                              |
| -------------------------------------------------------------------- | -------------------------------------------------- |
| [`components.md`](skills/pickle-ui-react/references/components.md)   | Every subpath, with its parts, variants and sizes. |
| [`composition.md`](skills/pickle-ui-react/references/composition.md) | The rules every component follows.                 |
| [`forms.md`](skills/pickle-ui-react/references/forms.md)             | Binding controls to React Hook Form.               |
| [`theming.md`](skills/pickle-ui-react/references/theming.md)         | Dark mode, tokens, `className`, `data-slot`.       |

## Use with AI agents

The package ships an agent skill for the installed version, at
`node_modules/@pickle-ui/react/skills/pickle-ui-react/SKILL.md`. It tells the
agent which component to pick, the rules to follow, and where the package
documents the rest.

Point your agent at it from your project's `AGENTS.md` or `CLAUDE.md`:

```md
Before building UI with @pickle-ui/react, read
node_modules/@pickle-ui/react/skills/pickle-ui-react/SKILL.md.
```

Or copy the `pickle-ui-react` folder into your agent's skills directory, such as
`.claude/skills` or `.agents/skills`, and copy it again after each upgrade.

## Upgrading from 0.x

Version 1.0 renames a few styling APIs: search your code for those below and
update them. Component changes made during the 1.0 betas are in the
[changelog](https://github.com/ugogo/pickle-ui/blob/main/packages/react/CHANGELOG.md),
under **Breaking**.

- **Package name.** `pickle-ui` is now published as `@pickle-ui/react`.
  Replace the dependency and every import, stylesheets included:
  `pickle-ui/button` becomes `@pickle-ui/react/button` and
  `pickle-ui/styles.css` becomes `@pickle-ui/react/styles.css`.
- **Status tokens.** `--destructive-foreground`, `--info-foreground`,
  `--success-foreground` and `--warning-foreground` now hold the text color for
  a solid fill (white, or a dark shade for success and warning). Tinted text such as
  `text-destructive-foreground` on a badge becomes
  `text-destructive-subtle-foreground`, and tinted backgrounds like
  `bg-destructive/8` become `bg-destructive-subtle`, which already adapts to
  dark mode.
- **Chart colors.** `--chart-1` … `--chart-5` are gone. If your charts use them,
  declare them in your own stylesheet.
- **Radius.** `--radius` is gone, and `createTheme` has no `radius` option. Set
  the steps you need instead, from `--radius-xs` to `--radius-2xl`.
- **Slot class props.** `thumbClassName` and `trackClassName` on `Slider`
  become `classNames={{ thumb, track }}`. `labelClassName` on `Checkbox`,
  `Switch` and `RadioGroup.Item`, and `classNames` on `Button`, `Checkbox`,
  `RadioGroup.Item`, `Select` and `Switch`, become [`data-slot` classes](skills/pickle-ui-react/references/theming.md#2-pass-classname).
  `contentClassName` and `viewportClassName` on `ScrollArea` become
  `classNames={{ content, viewport }}`, and `containerClassName` on `Table`
  becomes `classNames={{ container }}`.
- **Input and Textarea.** Each renders one element, without a wrapper.
  `className` and `data-size` sit on the `input` or the `textarea`.
  `[data-slot='input-control']` becomes `[data-slot='input']`, and
  `[data-slot='textarea-control']` becomes `[data-slot='textarea']`.
  `classNames.input` and `classNames.textarea` become `className`.
  `size` takes no number: set a [class](skills/pickle-ui-react/references/theming.md#2-pass-classname), such as `w-20`.
- **Checkbox, Switch and RadioGroup.** The label wraps the control.
  `Checkbox.Label`, `Switch.Label` and `RadioGroup.Item.Label` become the
  `label` prop. `[data-slot='checkbox-field']` and
  `[data-slot='switch-field']` become `[data-slot='checkbox-label']` and
  `[data-slot='switch-label']`.
- **Stylesheet.** `@pickle-ui/react/styles.css` is unchanged as the entry point. It is
  now split into `@pickle-ui/react/theme.css` and `@pickle-ui/react/base.css`, and no longer
  depends on the `shadcn` package.

## Development

This package lives in `packages/react` of the
[Pickle UI monorepo](https://github.com/ugogo/pickle-ui). Its root README has
the commands, and `AGENTS.md` the rules for contributing.

## License

MIT
