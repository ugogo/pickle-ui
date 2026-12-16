'use client';

import { useFieldControl, useFieldValue, type WithoutAriaInvalid } from './Form.context';
import { RadioCards, type RadioCardsProps } from './RadioCards';

type FormRadioCardsProps = WithoutAriaInvalid<RadioCardsProps>;

function FormRadioCardsRoot({ name, ...props }: FormRadioCardsProps) {
  const field = useFieldValue({
    defaultValue: props.defaultValue,
    name,
  });

  const controlProps = useFieldControl({ disabled: props.disabled, name: field.name });

  return (
    <RadioCards
      {...props}
      {...controlProps}
      inputRef={field.ref}
      name={field.name}
      onBlur={(event) => {
        // Moving between the cards stays in the field.
        if (!event.currentTarget.contains(event.relatedTarget)) {
          field.onBlur();
        }

        props.onBlur?.(event);
      }}
      onValueChange={(value, eventDetails) => {
        field.onChange(value);
        props.onValueChange?.(value, eventDetails);
      }}
      value={field.value}
    />
  );
}

const FormRadioCards = Object.assign(FormRadioCardsRoot, {
  Indicator: RadioCards.Indicator,
  Item: RadioCards.Item,
});

export { FormRadioCards };
export type { FormRadioCardsProps };
