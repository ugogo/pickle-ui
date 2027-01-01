import { FormRadioGroup, type FormRadioGroupProps } from './form-radio-group';
import { RadioCards } from './radio-cards';

type FormRadioCardsProps = FormRadioGroupProps;

function FormRadioCardsRoot(props: FormRadioCardsProps) {
  return <FormRadioGroup data-slot="radio-cards" {...props} />;
}

const FormRadioCards = Object.assign(FormRadioCardsRoot, {
  Indicator: RadioCards.Indicator,
  Item: RadioCards.Item,
});

export { FormRadioCards };
export type { FormRadioCardsProps };
