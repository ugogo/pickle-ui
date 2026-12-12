'use client';

import * as React from 'react';

import {
  useFieldControl,
  useFieldValue,
  usePlainFieldLabel,
  type WithoutAriaInvalid,
} from './Form.context';
import { Select, type SelectProps } from './Select';

type FormSelectProps = WithoutAriaInvalid<SelectProps>;

function FormSelectRoot({ name, ...props }: FormSelectProps) {
  const field = useFieldValue({
    componentName: 'Form.Select',
    defaultValue: props.defaultValue,
    name,
  });

  usePlainFieldLabel();

  return (
    <Select
      {...props}
      inputRef={field.ref}
      name={field.name}
      onValueChange={(value, eventDetails) => {
        field.onChange(value);
        props.onValueChange?.(value, eventDetails);
      }}
      value={field.value}
    />
  );
}

function FormSelectTrigger({
  id,
  ...props
}: WithoutAriaInvalid<React.ComponentProps<typeof Select.Trigger>>) {
  const controlProps = useFieldControl({ id });

  return <Select.Trigger {...props} {...controlProps} />;
}

const FormSelect = Object.assign(FormSelectRoot, {
  Content: Select.Content,
  Group: Select.Group,
  GroupLabel: Select.GroupLabel,
  Item: Select.Item,
  Label: Select.Label,
  Separator: Select.Separator,
  Trigger: FormSelectTrigger,
  Value: Select.Value,
});

export { FormSelect };
export type { FormSelectProps };
