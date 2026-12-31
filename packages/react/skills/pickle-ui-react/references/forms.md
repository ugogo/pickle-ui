# Forms

`Form` binds its controls to React Hook Form. Pass the return value of
`useForm` to the `form` prop. Each `Form.Field` names one value, and the
`Form` control inside it reads that name.

```tsx
import { useForm } from 'react-hook-form';
import { Form } from '@pickle-ui/react/form';

type SignUpValues = {
  email: string;
  role: string;
};

export function SignUpForm() {
  const form = useForm<SignUpValues>({
    defaultValues: { email: '', role: 'designer' },
  });

  return (
    <Form form={form} onSubmit={(values) => console.log(values)}>
      <Form.Field label="Email" name="email">
        <Form.Input autoComplete="email" />
      </Form.Field>

      <Form.Field label="Role" name="role">
        <Form.Select>
          <Form.Select.Trigger>
            <Form.Select.Value placeholder="Select a role" />
          </Form.Select.Trigger>
          <Form.Select.Content>
            <Form.Select.Item value="designer">Designer</Form.Select.Item>
            <Form.Select.Item value="engineer">Engineer</Form.Select.Item>
          </Form.Select.Content>
        </Form.Select>
      </Form.Field>

      <Form.Button type="submit">Save</Form.Button>
    </Form>
  );
}
```

- A `Form` control takes no `value` or `checked` of its own: the form holds it.
  Set `defaultValues` in `useForm`, and call `form.setValue`.
- `Form.Field` takes `label`, `description` and `error`. It shows the value's
  validation error under the control.
- A `Form.Switch` or `Form.Checkbox` brings its own `label`, so its `Form.Field`
  takes only a `name`.
- `Slider` and `ColorPicker` have no `Form` version. Bind them with React Hook
  Form's `Controller`.

## Validation

Validate with a schema, through a React Hook Form resolver. With Zod 4:

```bash
pnpm add zod @hookform/resolvers
```

```tsx
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const schema = z.object({
  email: z.email('Enter a valid email address.'),
  role: z.string().min(1, 'Pick a role.'),
});

const form = useForm({
  defaultValues: { email: '', role: '' },
  resolver: zodResolver(schema),
});
```

Leave the browser's constraints out. `required`, `type="email"`, `min` or
`pattern` run the browser's own checks: they turn the control red with no
message. Express them in the schema, and use `inputMode="email"` for the email
keyboard.

## Select

`Select.Value` shows the label of the selected `Select.Item`, found among the
select's children. When the items sit in a component of your own, or the list
is long, pass the labels in `items`. Type the value with a type argument:
`<Select<Role>>`.

An empty select has the value `''` or `null`: `Select.Value` then shows its
`placeholder`.

```tsx
<Form.Select items={{ designer: 'Designer', engineer: 'Engineer' }}>
  …
  <Form.Select.Content>
    {roles.map((role) => (
      <RoleItem key={role} value={role} />
    ))}
  </Form.Select.Content>
</Form.Select>
```

## Checkbox group

Checkboxes that share one value, an array, go in `Form.CheckboxGroup`. Each
checkbox's `value` joins the array when it is checked. Add `allValues` and a
`Checkbox` with `parent` for a select-all checkbox.

```tsx
<Form.Field label="Grocery list" name="list">
  <Form.CheckboxGroup>
    {ingredients.map((ingredient) => (
      <Checkbox key={ingredient.id} label={ingredient.name} value={ingredient.id} />
    ))}
  </Form.CheckboxGroup>
</Form.Field>
```

## Radio and checkbox cards

`Form.RadioCards` binds like `Form.RadioGroup`, and `Form.CheckboxCards`, whose
value is an array, like `Form.CheckboxGroup`. Each card is the radio or the
checkbox: its children are free, and `className` lays the cards out.

```tsx
<Form.Field label="Species" name="species">
  <Form.RadioCards className="grid-cols-2">
    <Form.RadioCards.Item value="cat">
      <IconCat />
      Cat
    </Form.RadioCards.Item>
    <Form.RadioCards.Item value="dog">
      <IconDog />
      Dog
    </Form.RadioCards.Item>
  </Form.RadioCards>
</Form.Field>
```

## Toggle group

`Form.ToggleGroup` binds a `Toggle.Group`. The form holds the value of the toggle
that is on, not an array, and `''` when none is. With `multiple`, it holds the
array. `required` keeps a toggle on: it is not a validation rule.

```tsx
<Form.Field label="View" name="view">
  <Form.ToggleGroup required>
    <Toggle value="day">Day</Toggle>
    <Toggle value="week">Week</Toggle>
  </Form.ToggleGroup>
</Form.Field>
```

## Input group

An input with an addon is a `Form.InputGroup`. Its `Input` is
bound like `Form.Input`, and the group draws their frame. Its parts show in the
order you write them:

```tsx
<Form.Field label="Website" name="website">
  <Form.InputGroup>
    <Form.InputGroup.Addon>https://</Form.InputGroup.Addon>
    <Form.InputGroup.Input />
  </Form.InputGroup>
</Form.Field>
```

- `align` on `Addon` sets its padding: `inline-start` (the default) before the
  input, `inline-end` after it. `Button` takes the same values, `inline-end` by default.
- Two inputs in one group have no line between them. Add `border-s` to the second.

## Fieldset

A `Form.Field` holds one value and one control. Several go in a `Form.Fieldset`,
a group named by its `legend`:

```tsx
<Form.Fieldset legend="Contact">
  <Form.Field label="Email" name="email">
    <Form.Input />
  </Form.Field>
  <Form.Field label="Phone" name="phone">
    <Form.Input />
  </Form.Field>
</Form.Fieldset>
```

- A control with its own `label` or `aria-label` (a row of checkboxes, the inputs
  of one `Form.InputGroup`, a stepper) goes in the fieldset without a `Form.Field`.
  It turns red but shows no message: pass it as the fieldset's `error`,
  `errors.firstName?.message ?? errors.lastName?.message`, from `form.formState`.
- `name` shows the error of a value the whole group edits, such as an array.
  `description` and `error` work as on `Form.Field`.
- `disabled` disables every `Form.Field` and `Form` control in it. A plain
  `Checkbox` or `Switch` needs its own `disabled`.

## Labels and ids

`Form.Field` and `Form.Label` only work inside a `Form`. Set an `id` on the control, or on `Form.Autocomplete` itself: the field's label
follows it. A control not built on Base UI, such as a plain `<input>`, needs
`<Form.Label htmlFor="…">` instead of the field's `label`.

Outside a `Form`, `Select.Label`, `Slider.Label` and the `label` prop of
`Checkbox`, `Switch` and `RadioGroup.Item` name their control. `Input`,
`Textarea` and `Autocomplete` have no label part: give them an `aria-label`, or a
`<label htmlFor>` of your own.
