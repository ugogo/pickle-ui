'use client';

import { composeRefs } from '../../lib/compose-refs';
import { CheckboxCards, type CheckboxCardsProps } from './CheckboxCards';
import { useFieldControl, useFieldValue, type WithoutAriaInvalid } from './Form.context';

type FormCheckboxCardsProps = WithoutAriaInvalid<CheckboxCardsProps> & {
  /** The form value, when the group is not in a `Form.Field`. */
  name?: string;
};

function FormCheckboxCardsRoot({ name, ref, ...props }: FormCheckboxCardsProps) {
  const field = useFieldValue({
    defaultValue: props.defaultValue ?? [],
    name,
  });

  const controlProps = useFieldControl({ disabled: props.disabled, name: field.name });

  return (
    <CheckboxCards
      {...props}
      {...controlProps}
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
      // `setFocus` and a failed submit focus the first card, found when they call.
      ref={composeRefs(ref, (group: HTMLDivElement | null) =>
        field.ref(
          group && { focus: () => group.querySelector<HTMLElement>('[role="checkbox"]')?.focus() },
        ),
      )}
      value={field.value}
    />
  );
}

const FormCheckboxCards = Object.assign(FormCheckboxCardsRoot, {
  Indicator: CheckboxCards.Indicator,
  Item: CheckboxCards.Item,
});

export { FormCheckboxCards };
export type { FormCheckboxCardsProps };
