import { CheckboxCards, type CheckboxCardsProps } from './CheckboxCards';
import { useFieldLabel, useFieldValue } from './Form.context';

export type FormCheckboxCardsProps = Omit<CheckboxCardsProps, 'invalid' | 'value'> & {
  name?: string;
};

function FormCheckboxCardsRoot({ name, onValueChange, ...props }: FormCheckboxCardsProps) {
  const { field, fieldState } = useFieldValue({ defaultValue: props.defaultValue ?? [], name });
  const labelProps = useFieldLabel(props);

  return (
    <CheckboxCards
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

/** A `CheckboxCards` bound to the field's value, an array. */
const FormCheckboxCards = Object.assign(FormCheckboxCardsRoot, {
  Indicator: CheckboxCards.Indicator,
  Item: CheckboxCards.Item,
});

export { FormCheckboxCards };
