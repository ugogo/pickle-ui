import { useFieldSelection } from './form.context';
import { RadioCards, type RadioCardsProps } from './radio-cards';

export type FormRadioCardsProps = Omit<RadioCardsProps, 'invalid' | 'value'> & {
  name?: string;
};

function FormRadioCardsRoot(props: FormRadioCardsProps) {
  return <RadioCards {...useFieldSelection(props)} />;
}

const FormRadioCards = Object.assign(FormRadioCardsRoot, {
  Indicator: RadioCards.Indicator,
  Item: RadioCards.Item,
});

export { FormRadioCards };
