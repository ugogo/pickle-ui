'use client';

import {
  useFieldControl,
  useFieldValue,
  usePlainFieldLabel,
  type WithoutAriaInvalid,
} from './Form.context';
import { RadioGroup, type RadioGroupProps } from './RadioGroup';

type FormRadioGroupProps = WithoutAriaInvalid<RadioGroupProps>;

function FormRadioGroupRoot({ id, name, ...props }: FormRadioGroupProps) {
  const field = useFieldValue({
    componentName: 'Form.RadioGroup',
    defaultValue: props.defaultValue,
    name,
  });

  const controlProps = useFieldControl({ id, name: field.name });
  usePlainFieldLabel();

  return (
    <RadioGroup
      {...props}
      {...controlProps}
      inputRef={field.ref}
      name={field.name}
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
