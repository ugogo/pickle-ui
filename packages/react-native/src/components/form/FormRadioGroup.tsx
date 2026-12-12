import { useFieldControl, useFieldValue } from './Form.context';
import { RadioGroup, type RadioGroupProps } from './RadioGroup';

export type FormRadioGroupProps = Omit<RadioGroupProps, 'value'> & {
  name?: string;
};

/** A `RadioGroup` bound to the field's value. */
function FormRadioGroupRoot({ name, onValueChange, ...props }: FormRadioGroupProps) {
  const field = useFieldValue({
    componentName: 'Form.RadioGroup',
    defaultValue: props.defaultValue,
    name,
  });

  const { accessibilityLabel, 'aria-labelledby': labelledBy } = useFieldControl();

  return (
    <RadioGroup
      accessibilityLabel={accessibilityLabel}
      aria-labelledby={labelledBy}
      {...props}
      onValueChange={(value) => {
        field.onChange(value);
        onValueChange?.(value);
      }}
      value={field.value}
    />
  );
}

const FormRadioGroup = Object.assign(FormRadioGroupRoot, {
  Item: RadioGroup.Item,
});

export { FormRadioGroup };
