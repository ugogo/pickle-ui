'use client';

import * as React from 'react';

import { Combobox, type ComboboxProps } from './Combobox';
import { useFieldControl, useFieldValue, type WithoutAriaInvalid } from './Form.context';

// Stable fallback so an unset multiple value keeps the same identity.
const EMPTY_VALUE: never[] = [];

type FormComboboxProps<Value, Multiple extends boolean | undefined = false> = WithoutAriaInvalid<
  ComboboxProps<Value, Multiple>
>;

function FormComboboxChipsInput({
  id,
  ...props
}: WithoutAriaInvalid<React.ComponentProps<typeof Combobox.ChipsInput>>) {
  const controlProps = useFieldControl({ id });

  return <Combobox.ChipsInput {...props} {...controlProps} />;
}

function FormComboboxInput({
  id,
  ...props
}: WithoutAriaInvalid<React.ComponentProps<typeof Combobox.Input>>) {
  const controlProps = useFieldControl({ id });

  return <Combobox.Input {...props} {...controlProps} />;
}

function FormComboboxRoot<Value, Multiple extends boolean | undefined = false>({
  name,
  ...props
}: FormComboboxProps<Value, Multiple>) {
  const field = useFieldValue({
    componentName: 'Form.Combobox',
    defaultValue: props.defaultValue,
    name,
  });

  return (
    <Combobox<Value, Multiple>
      {...props}
      inputRef={field.ref}
      name={field.name}
      onValueChange={(value, eventDetails) => {
        field.onChange(value);
        props.onValueChange?.(value, eventDetails);
      }}
      // Keep the combobox controlled while the form value is still unset.
      value={field.value ?? (props.multiple ? EMPTY_VALUE : null)}
    />
  );
}

const FormCombobox = Object.assign(FormComboboxRoot, {
  Chip: Combobox.Chip,
  Chips: Combobox.Chips,
  ChipsInput: FormComboboxChipsInput,
  Clear: Combobox.Clear,
  Collection: Combobox.Collection,
  Content: Combobox.Content,
  Empty: Combobox.Empty,
  Group: Combobox.Group,
  GroupLabel: Combobox.GroupLabel,
  Input: FormComboboxInput,
  Item: Combobox.Item,
  List: Combobox.List,
  Separator: Combobox.Separator,
  Status: Combobox.Status,
  Trigger: Combobox.Trigger,
  Value: Combobox.Value,
});

export { FormCombobox };
export type { FormComboboxProps };
