---
'@pickle-ui/react': patch
---

Fix `Form.Input` inside `Form.InputGroup`. An input now reports `aria-invalid` from the errors of its own `name`. Several inputs in one group each keep their own `name` and `id`: they all rendered the last input's, so only that one submitted. `Form.Field` gives a `Form.Select` or `Form.RadioGroup` wrapped in another element the same plain label as a direct child. `Form` takes the resolver's output type as a second type argument, as on React Native.
