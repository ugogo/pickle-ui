import { useFieldLabel, useFieldValue } from './Form.context';
import { RadioCards, type RadioCardsProps } from './RadioCards';

export type FormRadioCardsProps = Omit<RadioCardsProps, 'invalid' | 'value'> & {
  name?: string;
};

function FormRadioCardsRoot({ name, onValueChange, ...props }: FormRadioCardsProps) {
  const { field, fieldState } = useFieldValue({ defaultValue: props.defaultValue, name });
  const labelProps = useFieldLabel(props);

  return (
    <RadioCards
      {...labelProps}
      {...props}
      invalid={fieldState.invalid}
      onValueChange={(value) => {
        field.onChange(value);
        onValueChange?.(value);
      }}
      value={field.value}
    />
  );
}

/** A `RadioCards` bound to the field's value. */
const FormRadioCards = Object.assign(FormRadioCardsRoot, {
  Indicator: RadioCards.Indicator,
  Item: RadioCards.Item,
});

export { FormRadioCards };
