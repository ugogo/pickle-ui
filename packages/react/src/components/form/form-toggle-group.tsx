'use client';

import { CheckboxGroup as CheckboxGroupPrimitive } from '@base-ui/react/checkbox-group';
import { getPressedValues } from '@pickle-ui/core/styles/toggle';

import { composeRefs } from '../../lib/compose-refs';
import { Toggle, type ToggleGroupProps } from '../toggle';
import { FormGroupField } from './form-field';
import { type BoundProps, useFieldControl, useFieldValue } from './form.context';

type FormToggleGroupProps = BoundProps<ToggleGroupProps, 'defaultValue' | 'value'> & {
  /** The form value, when the group is not in a `Form.Field`. */
  name?: string;
};

function focusFirstToggle(group: HTMLDivElement) {
  const toggle = group.querySelector<HTMLElement>(
    '[aria-pressed]:not(:disabled, [aria-disabled="true"])',
  );

  toggle?.focus();
}

/** The form holds the `value` of the toggle that is on, `''` for none, or an array with `multiple`. */
function FormToggleGroup({ multiple = false, name, ref, ...props }: FormToggleGroupProps) {
  const field = useFieldValue({ defaultValue: multiple ? [] : '', name });
  const controlProps = useFieldControl({ disabled: props.disabled, name: field.name });
  const value = getPressedValues(field.value);

  return (
    <FormGroupField invalid={controlProps['aria-invalid']}>
      {/* To Base UI, toggles are buttons, not a form control: only this group reads the field. */}
      <CheckboxGroupPrimitive
        disabled={controlProps.disabled}
        render={
          <Toggle.Group
            {...props}
            {...controlProps}
            multiple={multiple}
            onBlur={(event) => {
              // Moving between the toggles stays in the field.
              if (!event.currentTarget.contains(event.relatedTarget)) {
                field.onBlur();
              }

              props.onBlur?.(event);
            }}
            onValueChange={(nextValue, eventDetails) => {
              field.onChange(multiple ? nextValue : (nextValue[0] ?? ''));
              props.onValueChange?.(nextValue, eventDetails);
            }}
            // `setFocus` and a failed submit focus the first enabled toggle, found when they call.
            ref={composeRefs(ref, (group: HTMLDivElement | null) =>
              field.ref(group && { focus: () => focusFirstToggle(group) }),
            )}
            value={value}
          />
        }
        value={value}
        // Base UI names the group after the field's label, which would win over `aria-label`.
        {...(props['aria-label'] && { 'aria-labelledby': undefined })}
      />
    </FormGroupField>
  );
}

export { FormToggleGroup };
export type { FormToggleGroupProps };
