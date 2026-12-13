'use client';

import * as React from 'react';

import { Autocomplete, type AutocompleteProps } from './Autocomplete';
import {
  FormControlContext,
  useFieldControl,
  useFieldValue,
  type WithoutAriaInvalid,
} from './Form.context';

type FormAutocompleteProps<Item> = WithoutAriaInvalid<AutocompleteProps<Item>>;

function FormAutocompleteInput({
  id,
  onBlur,
  ...props
}: WithoutAriaInvalid<React.ComponentProps<typeof Autocomplete.Input>>) {
  const control = React.useContext(FormControlContext);
  const controlProps = useFieldControl({ id, name: control?.name });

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
    name,
  });

  const control = React.useMemo(
    () => ({ name: field.name, onBlur: field.onBlur }),
    [field.name, field.onBlur],
  );

  return (
    <FormControlContext.Provider value={control}>
      <Autocomplete<Item>
        {...props}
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
