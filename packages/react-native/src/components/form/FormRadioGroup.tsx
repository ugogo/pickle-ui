import { useFieldSelection } from './Form.context';
import { RadioGroup, type RadioGroupProps } from './RadioGroup';

export type FormRadioGroupProps = Omit<RadioGroupProps, 'invalid' | 'value'> & {
  name?: string;
};

function FormRadioGroupRoot(props: FormRadioGroupProps) {
  return <RadioGroup {...useFieldSelection(props)} />;
}

const FormRadioGroup = Object.assign(FormRadioGroupRoot, {
  Item: RadioGroup.Item,
});

export { FormRadioGroup };
