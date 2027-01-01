import { useFieldSelection } from './form.context';
import { RadioGroup, type RadioGroupProps } from './radio-group';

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
