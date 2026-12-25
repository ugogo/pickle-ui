import { Checkbox, type CheckboxProps } from './Checkbox';
import { useFieldLabel, useFieldValue } from './Form.context';

export type FormCheckboxProps = Omit<CheckboxProps, 'checked' | 'invalid'> & {
  name?: string;
};

/** A `Checkbox` bound to the field's boolean value. */
export function FormCheckbox({ name, onCheckedChange, ...props }: FormCheckboxProps) {
  const { disabled, field, invalid } = useFieldValue({
    defaultValue: props.defaultChecked ?? false,
    disabled: props.disabled,
    name,
  });
  const labelProps = useFieldLabel(props);

  return (
    <Checkbox
      {...labelProps}
      {...props}
      checked={Boolean(field.value)}
      disabled={disabled}
      invalid={invalid}
      onCheckedChange={(checked) => {
        field.onChange(checked);
        // A touch never blurs the box, so the press itself marks the field as touched.
        field.onBlur();
        onCheckedChange?.(checked);
      }}
    />
  );
}
