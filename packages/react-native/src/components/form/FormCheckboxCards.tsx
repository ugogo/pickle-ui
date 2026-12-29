import { CheckboxCards, type CheckboxCardsProps } from './CheckboxCards';
import { useFieldSelection } from './Form.context';

export type FormCheckboxCardsProps = Omit<CheckboxCardsProps, 'invalid' | 'value'> & {
  name?: string;
};

function FormCheckboxCardsRoot(props: FormCheckboxCardsProps) {
  const { value, ...selection } = useFieldSelection({
    ...props,
    defaultValue: props.defaultValue ?? [],
  });

  return <CheckboxCards {...selection} value={value ?? []} />;
}

const FormCheckboxCards = Object.assign(FormCheckboxCardsRoot, {
  Indicator: CheckboxCards.Indicator,
  Item: CheckboxCards.Item,
});

export { FormCheckboxCards };
