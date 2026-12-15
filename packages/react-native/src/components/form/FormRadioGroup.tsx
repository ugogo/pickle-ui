import { useFieldLabel, useFieldValue } from './Form.context';
import { RadioGroup, type RadioGroupProps } from './RadioGroup';

export type FormRadioGroupProps = Omit<RadioGroupProps, 'value'> & {
  name?: string;
};

function FormRadioGroupRoot({ name, onValueChange, ...props }: FormRadioGroupProps) {
  const { field } = useFieldValue({ defaultValue: props.defaultValue, name });
  const labelProps = useFieldLabel(props);

  return (
    <RadioGroup
      {...labelProps}
      {...props}
      onValueChange={(value) => {
        field.onChange(value);
        onValueChange?.(value);
      }}
      value={field.value}
    />
  );
}

/** A `RadioGroup` bound to the field's value. */
const FormRadioGroup = Object.assign(FormRadioGroupRoot, {
  Item: RadioGroup.Item,
});

export { FormRadioGroup };
