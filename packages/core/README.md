# @pickle-ui/core

What Pickle UI's web and React Native packages share. Don't install it: use
[`@pickle-ui/react`](https://github.com/ugogo/pickle-ui/tree/main/packages/react) or
[`@pickle-ui/react-native`](https://github.com/ugogo/pickle-ui/tree/main/packages/react-native),
which bring it along. Its files can change in any release.

To change the tokens, read the theming guide for
[the web](https://github.com/ugogo/pickle-ui/blob/main/packages/react/skills/pickle-ui-react/references/theming.md)
or
[React Native](https://github.com/ugogo/pickle-ui/blob/main/packages/react-native/skills/pickle-ui-react-native/references/theming.md).

| File             | Contents                                                                                                           |
| ---------------- | ------------------------------------------------------------------------------------------------------------------ |
| `native.css`     | Colors, as Uniwind's `light` and `dark` themes.                                                                    |
| `base.css`       | What both packages' `base.css` import: the three files below, the shared styles' classes and the disabled opacity. |
| `typography.css` | The type scale behind `Text`.                                                                                      |
| `motion.css`     | Durations, easing and the enter scale of the transitions.                                                          |
| `radius.css`     | The radius scale behind `rounded-*`.                                                                               |
| `src/theme.ts`   | `createTheme`, which derives a theme from one brand color.                                                         |
| `src/styles`     | The look each component shares on both platforms.                                                                  |
| `src/tv.ts`      | `tv` and `twMerge`, set up for the tokens.                                                                         |
