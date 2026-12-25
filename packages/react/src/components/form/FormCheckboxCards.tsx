import { CheckboxCards } from './CheckboxCards';
import { FormCheckboxGroup, type FormCheckboxGroupProps } from './FormCheckboxGroup';

type FormCheckboxCardsProps = FormCheckboxGroupProps;

function FormCheckboxCardsRoot(props: FormCheckboxCardsProps) {
  return <FormCheckboxGroup data-slot="checkbox-cards" {...props} />;
}

const FormCheckboxCards = Object.assign(FormCheckboxCardsRoot, {
  Indicator: CheckboxCards.Indicator,
  Item: CheckboxCards.Item,
});

export { FormCheckboxCards };
export type { FormCheckboxCardsProps };
