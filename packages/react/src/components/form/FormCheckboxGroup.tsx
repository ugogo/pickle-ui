'use client';

import { composeRefs } from '../../lib/compose-refs';
import { CheckboxGroup, type CheckboxGroupProps } from './CheckboxGroup';
import { useFieldControl, useFieldValue, type WithoutAriaInvalid } from './Form.context';

type FormCheckboxGroupProps = WithoutAriaInvalid<CheckboxGroupProps> & {
  /** The form value, when the group is not in a `Form.Field`. */
  name?: string;
};

function FormCheckboxGroup({ id, name, ref, ...props }: FormCheckboxGroupProps) {
  const field = useFieldValue({
    defaultValue: props.defaultValue ?? [],
    disabled: props.disabled,
    name,
  });

  const controlProps = useFieldControl({ id, name: field.name });

  return (
    <CheckboxGroup
      {...props}
      {...controlProps}
      disabled={field.disabled}
      onBlur={(event) => {
        // Moving between the checkboxes stays in the field.
        if (!event.currentTarget.contains(event.relatedTarget)) {
          field.onBlur();
        }

        props.onBlur?.(event);
      }}
      onValueChange={(value, eventDetails) => {
        field.onChange(value);
        props.onValueChange?.(value, eventDetails);
      }}
      // `setFocus` and a failed submit focus the first checkbox, found when they call.
      ref={composeRefs(ref, (group: HTMLDivElement | null) =>
        field.ref(
          group && { focus: () => group.querySelector<HTMLElement>('[role="checkbox"]')?.focus() },
        ),
      )}
      value={field.value}
    />
  );
}

export { FormCheckboxGroup };
export type { FormCheckboxGroupProps };
