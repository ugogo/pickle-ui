import { createContext, use } from 'react';

import { Autocomplete, type AutocompleteInputProps, type AutocompleteProps } from './autocomplete';
import { useFormInput } from './form-input';
import { useFieldValue } from './form.context';

export type FormAutocompleteInputProps = Omit<AutocompleteInputProps, 'invalid'>;

export type FormAutocompleteProps<Item> = Omit<AutocompleteProps<Item>, 'value'> & {
  name?: string;
};

/** The root's form value, for its input: its name can differ from the field's. */
const FormAutocompleteContext = createContext<null | ReturnType<typeof useFieldValue>>(null);

function FormAutocompleteInput(props: FormAutocompleteInputProps) {
  const root = use(FormAutocompleteContext);
  // The root holds the value and writes it, for a picked suggestion too.
  const {
    onChangeText: _onChangeText,
    value: _value,
    ...input
  } = useFormInput({
    ...props,
    disabled: props.disabled || root?.disabled,
    name: root?.field.name,
  });

  return (
    <Autocomplete.Input
      {...input}
      clearLabel={props.clearLabel}
      onChangeText={props.onChangeText}
      showClear={props.showClear}
      size={props.size}
    />
  );
}

function FormAutocompleteRoot<Item>({
  name,
  onValueChange,
  ...props
}: FormAutocompleteProps<Item>) {
  const root = useFieldValue({
    defaultValue: props.defaultValue,
    disabled: props.disabled,
    name,
  });

  return (
    <FormAutocompleteContext value={root}>
      <Autocomplete<Item>
        {...props}
        disabled={root.disabled}
        onValueChange={(value) => {
          root.field.onChange(value);
          onValueChange?.(value);
        }}
        value={root.field.value ?? ''}
      />
    </FormAutocompleteContext>
  );
}

/** An `Autocomplete` bound to the field's value. The return key submits the form. */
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
