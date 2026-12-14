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
  const controlProps = useFieldControl({ id, name: registration.name });

  if (!groupRole) {
    return <Input {...props} {...registration} {...controlProps} />;
  }

  if (groupRole === 'field-control') {
    return <InputGroupInput {...props} {...registration} {...controlProps} />;
  }

  // A Base UI field gives every control in it one name and one id, so an
  // input after the first gets a field of its own, with no element, and
  // keeps its own id.
  return (
    <Field.Root disabled={field?.disabled} render={({ children }) => <>{children}</>}>
      <InputGroupInput {...props} {...registration} {...controlProps} id={id} />
    </Field.Root>
  );
}

export { FormInput };
export type { FormInputProps };
