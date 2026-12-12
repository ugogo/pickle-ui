---
'@pickle-ui/react': patch
---

**Breaking:** `Input` and `Textarea` render one element, with no wrapper. `data-slot="input-control"` and `data-slot="textarea-control"` are gone: `className` and `data-size` now sit on the `input` (`data-slot="input"`) and the `textarea` (`data-slot="textarea"`). `classNames.input` and `classNames.textarea` are deprecated for `className`. A `className` on `InputGroup.Input` now reaches its input. Every field draws its inner highlight as an inset shadow, one pixel inside the border.
