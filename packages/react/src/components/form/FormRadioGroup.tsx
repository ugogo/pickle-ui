'use client';

import { useFieldControl, useFieldValue, type WithoutAriaInvalid } from './Form.context';
import { RadioGroup, type RadioGroupProps } from './RadioGroup';

type FormRadioGroupProps = WithoutAriaInvalid<RadioGroupProps>;

function FormRadioGroupRoot({ id, name, ...props }: FormRadioGroupProps) {
  const field = useFieldValue({
    defaultValue: props.defaultValue,
    name,
  });

  const controlProps = useFieldControl({ id, name: field.name });

  return (
    <RadioGroup
      {...props}
      {...controlProps}
      // React Hook Form's `disabled`, on the form or the control.
      disabled={props.disabled || field.disabled}
      inputRef={field.ref}
      name={field.name}
      onBlur={(event) => {
        // Moving between the radios stays in the field.
        if (!event.currentTarget.contains(event.relatedTarget)) {
          field.onBlur();
        }

        props.onBlur?.(event);
      }}
      onValueChange={(value, eventDetails) => {
        field.onChange(value);
        props.onValueChange?.(value, eventDetails);
      }}
      value={field.value}
    />
  );
}

const FormRadioGroup = Object.assign(FormRadioGroupRoot, {
  Item: RadioGroup.Item,
});

export { FormRadioGroup };
export type { FormRadioGroupProps };
