'use client';

import { FormGroupField } from './form-field';
import { type BoundProps, useFieldControl, useFieldValue } from './form.context';
import { RadioGroup, type RadioGroupProps } from './radio-group';

type FormRadioGroupProps = BoundProps<RadioGroupProps>;

function FormRadioGroupRoot({ name, ...props }: FormRadioGroupProps) {
  const field = useFieldValue({
    defaultValue: props.defaultValue,
    inputRef: props.inputRef,
    name,
  });

  const controlProps = useFieldControl({ disabled: props.disabled, name: field.name });

  return (
    <FormGroupField invalid={controlProps['aria-invalid']}>
      <RadioGroup
        {...props}
        {...controlProps}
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
        // Keep the group controlled while the form value is still unset.
        value={field.value ?? null}
      />
    </FormGroupField>
  );
}

const FormRadioGroup = Object.assign(FormRadioGroupRoot, {
  Item: RadioGroup.Item,
});

export { FormRadioGroup };
export type { FormRadioGroupProps };
