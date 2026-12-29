---
'@pickle-ui/react': minor
---

**Breaking:** `data-slot` values follow `<component>-<part>` everywhere:

- `RadioGroup`: `radio`, `radio-indicator` and `radio-label` are `radio-group-item`, `radio-group-indicator` and `radio-group-label`.
- `RadioCards` and `CheckboxCards`: `radio-card` and `checkbox-card` are `radio-cards-item` and `checkbox-cards-item`, and their `-indicator` follows.
- `Form`: `field`, `field-label`, `field-description`, `field-error` and `fieldset*` are `form-field`, `form-label`, `form-description`, `form-error` and `form-fieldset*`.
- `InputGroup.Button`, `.Input` and `.Textarea` render `input-group-button`, `input-group-input` and `input-group-textarea`, no longer `button`, `input` and `textarea`.
