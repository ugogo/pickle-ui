import { Checkbox, type CheckboxProps } from './Checkbox';
import { useFieldControl, useFieldValue } from './Form.context';

export type FormCheckboxProps = Omit<CheckboxProps, 'checked' | 'invalid'> & {
  name?: string;
};

/** A `Checkbox` bound to the field's boolean value. */
export function FormCheckbox({ name, onCheckedChange, ...props }: FormCheckboxProps) {
  const field = useFieldValue({
    componentName: 'Form.Checkbox',
    defaultValue: props.defaultChecked ?? false,
    name,
  });

  const { accessibilityLabel, invalid } = useFieldControl({ name: field.name });

  return (
    <Checkbox
      // A `label` already names the checkbox.
      accessibilityLabel={props.label ? undefined : accessibilityLabel}
      {...props}
      checked={Boolean(field.value)}
      invalid={invalid}
      onCheckedChange={(checked) => {
        field.onChange(checked);
        onCheckedChange?.(checked);
      }}
    />
  );
}
