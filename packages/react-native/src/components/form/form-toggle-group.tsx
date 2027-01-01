import { getPressedValues } from '@pickle-ui/core/styles/toggle';

import { Toggle, type ToggleGroupProps } from '../toggle';
import { useFieldLabel, useFieldValue } from './form.context';

export type FormToggleGroupProps = Omit<ToggleGroupProps, 'defaultValue' | 'invalid' | 'value'> & {
  name?: string;
};

/** The form holds the `value` of the toggle that is on, `''` for none, or an array with `multiple`. */
export function FormToggleGroup({
  multiple = false,
  name,
  onValueChange,
  ...props
}: FormToggleGroupProps) {
  const { disabled, field, invalid } = useFieldValue({
    defaultValue: multiple ? [] : '',
    disabled: props.disabled,
    name,
  });

  const labelProps = useFieldLabel(props);

  return (
    <Toggle.Group
      {...labelProps}
      {...props}
      disabled={disabled}
      invalid={invalid}
      multiple={multiple}
      onValueChange={(value) => {
        field.onChange(multiple ? value : (value[0] ?? ''));
        // A touch never blurs the group, so the press itself marks the field as touched.
        field.onBlur();
        onValueChange?.(value);
      }}
      value={getPressedValues(field.value)}
    />
  );
}
