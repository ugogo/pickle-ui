'use client';

import * as React from 'react';

import { Autocomplete, type AutocompleteProps } from './Autocomplete';
import {
  FormControlContext,
  useFieldControl,
  useFieldState,
  useFieldValue,
  type WithoutAriaInvalid,
} from './Form.context';

// Without `id`: the field's label only follows the one on `Form.Autocomplete`.
type FormAutocompleteInputProps = Omit<
  WithoutAriaInvalid<React.ComponentProps<typeof Autocomplete.Input>>,
  'id'
>;

type FormAutocompleteProps<Item> = WithoutAriaInvalid<AutocompleteProps<Item>>;

function FormAutocompleteInput({ onBlur, ...props }: FormAutocompleteInputProps) {
  const control = React.useContext(FormControlContext);
  const controlProps = useFieldControl({ disabled: props.disabled, name: control?.name });

  return (
    <Autocomplete.Input
      {...props}
      {...controlProps}
      onBlur={(event) => {
        control?.onBlur();
        onBlur?.(event);
      }}
    />
  );
}

function FormAutocompleteRoot<Item>({ name, ...props }: FormAutocompleteProps<Item>) {
  const field = useFieldValue({
    defaultValue: props.defaultValue,
    inputRef: props.inputRef,
    name,
  });

  const { disabled } = useFieldState({ disabled: props.disabled, name: field.name });

  return (
    <FormControlContext.Provider value={field}>
      <Autocomplete<Item>
        {...props}
        disabled={disabled}
        inputRef={field.ref}
        name={field.name}
        onValueChange={(value, eventDetails) => {
          field.onChange(value);
          props.onValueChange?.(value, eventDetails);
        }}
        // Keep the input controlled while the form value is still unset.
        value={field.value ?? ''}
      />
    </FormControlContext.Provider>
  );
}

const FormAutocomplete = Object.assign(FormAutocompleteRoot, {
  Collection: Autocomplete.Collection,
  Content: Autocomplete.Content,
  Empty: Autocomplete.Empty,
  Group: Autocomplete.Group,
  GroupLabel: Autocomplete.GroupLabel,
  Input: FormAutocompleteInput,
  Item: Autocomplete.Item,
  List: Autocomplete.List,
  Separator: Autocomplete.Separator,
  Status: Autocomplete.Status,
});

export { FormAutocomplete };
export type { FormAutocompleteProps };
