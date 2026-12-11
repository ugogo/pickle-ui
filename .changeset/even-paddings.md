---
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

Paddings are whole even pixel values: buttons, inputs, textareas, input groups, groups and combobox chips drop the 1px border offset, and the switch track insets its thumb by 2px (now 32×20). Badges are 2px taller (`md` 20px, `lg` 24px) with even padding, and `h1` / `h2` track at `-0.025em` like the smaller headings.
