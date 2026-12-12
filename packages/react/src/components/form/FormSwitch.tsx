'use client';

import { useFieldControl, useFieldValue, type WithoutAriaInvalid } from './Form.context';
import { Switch, type SwitchProps } from './Switch';

type FormSwitchProps = WithoutAriaInvalid<SwitchProps>;

function FormSwitchRoot({ id, name, ...props }: FormSwitchProps) {
  const field = useFieldValue({
    componentName: 'Form.Switch',
    defaultValue: props.defaultChecked ?? false,
    name,
  });

  const controlProps = useFieldControl({ id, name: field.name });

  return (
    <Switch
      {...props}
      {...controlProps}
      checked={Boolean(field.value)}
      inputRef={field.ref}
      name={field.name}
      onCheckedChange={(checked, eventDetails) => {
        field.onChange(checked);
        props.onCheckedChange?.(checked, eventDetails);
      }}
    />
  );
}

const FormSwitch = Object.assign(FormSwitchRoot, {
  Label: Switch.Label,
});

export { FormSwitch };
export type { FormSwitchProps };
