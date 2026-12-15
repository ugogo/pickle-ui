---
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

Storybook is now the documentation, and the README holds the install steps and links.

- The sidebar groups components by purpose (Actions, Forms, Layout, Content, Overlays, Feedback), under the Getting started, Theming and Recipes guides.
- Each docs page opens with what the component is for, then its examples, then its props. Every component gains that one-line JSDoc.
- The review grid, `All`, is renamed `Review`. It draws overlays open and forces hover, focus and pressed states.
- The components table, composition rules, forms and theming guides move from the README to `skills/<skill>/references`, shipped with the agent skill.
- The recipes are stories in `src/recipes/Recipes.stories.tsx`.
