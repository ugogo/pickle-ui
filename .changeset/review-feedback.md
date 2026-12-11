---
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

Apply design review feedback. Removed: the `Sidebar` component (the `--sidebar-*` tokens stay) and the `sm` size of `Combobox.Input`. Menu, Select and Combobox items are medium weight like buttons; inputs, textareas, input groups and combobox chips darken their border on hover like the select trigger; `Select` lists keep their inner padding without a group; buttons trim 2px of padding on the side holding an icon next to a label (`data-icon-start` / `data-icon-end`) on web and native, unless `className` sets its own padding; badges get more horizontal padding; the slider thumb shows its ring on keyboard focus; alert actions sit top-right; tabs are 32px tall like `md` buttons, with a 44px touch area; headings are tracked tighter on web and native.
