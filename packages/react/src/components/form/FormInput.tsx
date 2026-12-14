'use client';

import { Field } from '@base-ui/react/field';
import * as React from 'react';

import {
  FormFieldContext,
  FormInputGroupContext,
  useFieldControl,
  useFieldRegistration,
  type WithoutAriaInvalid,
} from './Form.context';
import { Input } from './Input';
import { InputGroupInput } from './InputGroup';

type FormInputProps = WithoutAriaInvalid<React.ComponentProps<typeof Input>>;

function FormInput({ id, name, ...props }: FormInputProps) {
  const groupRole = React.useContext(FormInputGroupContext);
  const field = React.useContext(FormFieldContext);
  const registration = useFieldRegistration(name);

  const controlProps = useFieldControl({
    id,
    name: registration.name,
    ownField: groupRole === 'own-field',
  });

  const inputProps = {
    ...props,
    ...registration,
    ...controlProps,
    // Base UI names an input after its field, a group's included, and React Hook Form files
    // the text under the name of the input that changed.
    render: (renderProps: React.ComponentProps<'input'>) => (
      <input {...renderProps} name={registration.name} />
    ),
  };

  if (!groupRole) {
    return <Input {...inputProps} />;
  }

  if (groupRole === 'field-control') {
    return <InputGroupInput {...inputProps} />;
  }

  // A Base UI field gives every control in it one id, so an input after the first gets a field
  // of its own, with no element.
  return (
    <Field.Root disabled={field?.disabled} render={({ children }) => <>{children}</>}>
      <InputGroupInput {...inputProps} />
    </Field.Root>
  );
}

export { FormInput };
export type { FormInputProps };
