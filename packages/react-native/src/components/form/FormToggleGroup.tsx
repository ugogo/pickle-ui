import { getPressedValues } from '@pickle-ui/core/styles/toggle';

import { Toggle, type ToggleGroupProps } from '../Toggle';
import { useFieldLabel, useFieldValue } from './Form.context';

export type FormToggleGroupProps = Omit<ToggleGroupProps, 'defaultValue' | 'invalid' | 'value'> & {
  name?: string;
};

/** The form holds the `value` of the toggle that is on, `''` for none, or an array with `multiple`. */
export function FormToggleGroup({ multiple = false, name, ...props }: FormToggleGroupProps) {
  const labelProps = useFieldLabel(props);

  const { disabled, field, invalid } = useFieldValue({
    defaultValue: multiple ? [] : '',
    disabled: props.disabled,
    name,
  });

  return (
    <Toggle.Group
      {...labelProps}
      {...props}
      disabled={disabled}
      invalid={invalid}
      multiple={multiple}
      onValueChange={(value) => {
        field.onChange(multiple ? value : (value[0] ?? ''));
        field.onBlur();
        props.onValueChange?.(value);
      }}
      value={getPressedValues(field.value)}
    />
  );
}
