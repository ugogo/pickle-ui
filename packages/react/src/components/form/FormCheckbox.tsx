'use client';

import { Checkbox, type CheckboxProps } from './Checkbox';
import { useFieldControl, useFieldValue, type WithoutAriaInvalid } from './Form.context';

type FormCheckboxProps = WithoutAriaInvalid<CheckboxProps>;

function FormCheckbox({ id, name, ...props }: FormCheckboxProps) {
  const field = useFieldValue({
    defaultValue: props.defaultChecked ?? false,
    name,
  });

  const controlProps = useFieldControl({ id, name: field.name });

  return (
    <Checkbox
      {...props}
      {...controlProps}
      checked={Boolean(field.value)}
      // React Hook Form's `disabled`, on the form or the control.
      disabled={props.disabled || field.disabled}
      inputRef={field.ref}
      name={field.name}
      onBlur={(event) => {
        field.onBlur();
        props.onBlur?.(event);
      }}
      onCheckedChange={(checked, eventDetails) => {
        field.onChange(checked);
        props.onCheckedChange?.(checked, eventDetails);
      }}
    />
  );
}

export { FormCheckbox };
export type { FormCheckboxProps };
