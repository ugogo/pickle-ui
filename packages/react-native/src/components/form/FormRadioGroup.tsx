import { useFieldSelection } from './Form.context';
import { RadioGroup, type RadioGroupProps } from './RadioGroup';

export type FormRadioGroupProps = Omit<RadioGroupProps, 'invalid' | 'value'> & {
  name?: string;
};

function FormRadioGroupRoot(props: FormRadioGroupProps) {
  return <RadioGroup {...useFieldSelection(props)} />;
}

/** A `RadioGroup` bound to the field's value. */
const FormRadioGroup = Object.assign(FormRadioGroupRoot, {
  Item: RadioGroup.Item,
});

export { FormRadioGroup };
