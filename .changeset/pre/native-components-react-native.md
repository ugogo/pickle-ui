---
'@pickle-ui/react-native': patch
---

- Interpolated text (`{count} items`) is one label in `Button`, `Badge`, `Tabs.Tab`, `Menu` items, `InputGroup.Addon` and the option cards, with no gap around the number.
- `Dialog` and `AlertDialog` titles and descriptions apply `truncate`, `numberOfLines`, margins and padding on iOS and Android.
- `Tabs.Tab` runs its own `onPress` and still selects the tab.
- `Grid`'s `align` wins over `placeItems`, as on the web.
- Check marks and the `Menu` submenu chevron draw correctly in right-to-left layouts.
- A long `Menu` label next to an icon wraps inside its row.
- The first overlay an app opens no longer scales when the system asks for less motion.
- `Button`'s loading spinner follows the `xs` and `xl` sizes.
- `Card.Header` finds a `Card.Action` inside a fragment.
- An app's CSS leaves out the classes only the stories use.
