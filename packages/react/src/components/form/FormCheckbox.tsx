'use client';

import { Checkbox, type CheckboxProps } from './Checkbox';
import { useFieldControl, useFieldValue, type WithoutAriaInvalid } from './Form.context';

type FormCheckboxProps = WithoutAriaInvalid<CheckboxProps>;

function FormCheckbox({ id, name, ...props }: FormCheckboxProps) {
  const field = useFieldValue({
    defaultValue: props.defaultChecked ?? false,
    name,
  });

  const controlProps = useFieldControl({ disabled: props.disabled, id, name: field.name });

  return (
    <Checkbox
      {...props}
      {...controlProps}
      checked={Boolean(field.value)}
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
