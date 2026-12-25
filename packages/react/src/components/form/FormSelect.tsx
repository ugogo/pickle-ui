'use client';

import * as React from 'react';

import {
  FormControlContext,
  useFieldControl,
  useFieldState,
  useFieldValue,
  type WithoutAriaInvalid,
} from './Form.context';
import { Select, type SelectProps } from './Select';

type FormSelectProps<
  Value = unknown,
  Multiple extends boolean | undefined = false,
> = WithoutAriaInvalid<SelectProps<Value, Multiple>>;

function FormSelectRoot<Value, Multiple extends boolean | undefined = false>({
  name,
  ...props
}: FormSelectProps<Value, Multiple>) {
  const field = useFieldValue({
    defaultValue: props.defaultValue,
    inputRef: props.inputRef,
    name,
  });

  const { disabled } = useFieldState({ disabled: props.disabled, name: field.name });

  return (
    <FormControlContext.Provider value={field}>
      <Select
        {...props}
        disabled={disabled}
        inputRef={field.ref}
        name={field.name}
        onOpenChange={(open, eventDetails) => {
          // Tabbing out of the open list skips the trigger, so its blur never comes.
          if (!open && eventDetails.reason === 'focus-out') {
            field.onBlur();
          }

          props.onOpenChange?.(open, eventDetails);
        }}
        onValueChange={(value, eventDetails) => {
          field.onChange(value);
          props.onValueChange?.(value, eventDetails);
        }}
        // Keep the select controlled while the form value is still unset.
        value={field.value ?? (props.multiple ? [] : null)}
      />
    </FormControlContext.Provider>
  );
}

function FormSelectTrigger({
  onBlur,
  ...props
}: WithoutAriaInvalid<React.ComponentProps<typeof Select.Trigger>>) {
  const control = React.useContext(FormControlContext);
  const controlProps = useFieldControl({ disabled: props.disabled, name: control?.name });

  return (
    <Select.Trigger
      {...props}
      {...controlProps}
      onBlur={(event) => {
        // Opening the list moves the focus into it, which doesn't leave the field.
        if (event.currentTarget.getAttribute('aria-expanded') !== 'true') {
          control?.onBlur();
        }

        onBlur?.(event);
      }}
    />
  );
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
