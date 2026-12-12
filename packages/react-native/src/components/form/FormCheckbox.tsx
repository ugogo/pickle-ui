import { Checkbox, type CheckboxProps } from './Checkbox';
import { useFieldLabel, useFieldValue } from './Form.context';

export type FormCheckboxProps = Omit<CheckboxProps, 'checked' | 'invalid'> & {
  name?: string;
};

/** A `Checkbox` bound to the field's boolean value. */
export function FormCheckbox({ name, onCheckedChange, ...props }: FormCheckboxProps) {
  const { field, fieldState } = useFieldValue({
    componentName: 'Form.Checkbox',
    defaultValue: props.defaultChecked ?? false,
    name,
  });

  // A `label` already names the checkbox.
  const { accessibilityLabel } = useFieldLabel(props.label);

  return (
    <Checkbox
      accessibilityLabel={accessibilityLabel}
      {...props}
      checked={Boolean(field.value)}
      invalid={fieldState.invalid}
      onCheckedChange={(checked) => {
        field.onChange(checked);
        onCheckedChange?.(checked);
      }}
    />
  );
}
