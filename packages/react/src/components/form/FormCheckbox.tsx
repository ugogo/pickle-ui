'use client';

import { Checkbox, type CheckboxProps } from './Checkbox';
import { useFieldControl, useFieldValue, type WithoutAriaInvalid } from './Form.context';

type FormCheckboxProps = WithoutAriaInvalid<CheckboxProps>;

function FormCheckboxRoot({ id, name, ...props }: FormCheckboxProps) {
  const field = useFieldValue({
    componentName: 'Form.Checkbox',
    defaultValue: props.defaultChecked ?? false,
    name,
  });

  const controlProps = useFieldControl({ id, name: field.name });

  return (
    <Checkbox
      {...props}
      {...controlProps}
      checked={Boolean(field.value)}
      inputRef={field.ref}
      name={field.name}
      onCheckedChange={(checked, eventDetails) => {
        field.onChange(checked);
        props.onCheckedChange?.(checked, eventDetails);
      }}
    />
  );
}

const FormCheckbox = Object.assign(FormCheckboxRoot, {
  Label: Checkbox.Label,
});

export { FormCheckbox };
export type { FormCheckboxProps };
