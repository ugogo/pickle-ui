import { useFieldSelection } from './Form.context';
import { RadioGroup, RadioGroupInvalidContext, type RadioGroupProps } from './RadioGroup';

export type FormRadioGroupProps = Omit<RadioGroupProps, 'value'> & {
  name?: string;
};

function FormRadioGroupRoot(props: FormRadioGroupProps) {
  const { invalid, ...selection } = useFieldSelection(props);

  return (
    <RadioGroupInvalidContext value={invalid}>
      <RadioGroup {...selection} />
    </RadioGroupInvalidContext>
  );
}

/** A `RadioGroup` bound to the field's value. */
const FormRadioGroup = Object.assign(FormRadioGroupRoot, {
  Item: RadioGroup.Item,
});

export { FormRadioGroup };
