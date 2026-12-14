'use client';

import { useFieldControl, useFieldValue, type WithoutAriaInvalid } from './Form.context';
import { Switch, type SwitchProps } from './Switch';

type FormSwitchProps = WithoutAriaInvalid<SwitchProps>;

function FormSwitch({ id, name, ...props }: FormSwitchProps) {
  const field = useFieldValue({
    defaultValue: props.defaultChecked ?? false,
    disabled: props.disabled,
    name,
  });

  const controlProps = useFieldControl({ id, name: field.name });

  return (
    <Switch
      {...props}
      {...controlProps}
      checked={Boolean(field.value)}
      disabled={field.disabled}
      inputRef={field.ref}
      name={field.name}
      onBlur={(event) => {
        field.onBlur();
        props.onBlur?.(event);
      }}
      onCheckedChange={(checked, eventDetails) => {
        field.onChange(checked);
        props.onCheckedChange?.(checked, eventDetails);
      }}
    />
  );
}

export { FormSwitch };
export type { FormSwitchProps };
