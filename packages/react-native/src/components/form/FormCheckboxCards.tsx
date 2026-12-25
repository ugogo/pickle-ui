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

/** A `CheckboxCards` bound to the field's value, an array. */
const FormCheckboxCards = Object.assign(FormCheckboxCardsRoot, {
  Indicator: CheckboxCards.Indicator,
  Item: CheckboxCards.Item,
});

export { FormCheckboxCards };
