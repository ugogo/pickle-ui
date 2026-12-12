import { Checkbox, type CheckboxProps } from './Checkbox';
import { useFieldLabel, useFieldValue } from './Form.context';

export type FormCheckboxProps = Omit<CheckboxProps, 'checked' | 'invalid'> & {
  name?: string;
};

/** A `Checkbox` bound to the field's boolean value. */
export function FormCheckbox({ name, onCheckedChange, ...props }: FormCheckboxProps) {
  const { field, fieldState } = useFieldValue({
    defaultValue: props.defaultChecked ?? false,
    name,
  });
  const labelProps = useFieldLabel(props);

  return (
    <Checkbox
      {...labelProps}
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
