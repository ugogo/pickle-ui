'use client';

import { Field } from '@base-ui/react/field';
import * as React from 'react';

import {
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
  const registration = useFieldRegistration({ componentName: 'Form.Input', name });

  const controlProps = useFieldControl({
    claimsId: groupRole !== 'own-field',
    id,
    name: registration.name,
  });

  if (!groupRole) {
    return <Input {...props} {...registration} {...controlProps} />;
  }

  const input = <InputGroupInput {...props} {...registration} {...controlProps} />;

  // A Base UI field gives every control in it one name and one id, so an
  // input after the first gets a field of its own, with no element.
  return groupRole === 'own-field' ? (
    <Field.Root render={renderChildren}>{input}</Field.Root>
  ) : (
    input
  );
}

function renderChildren({ children }: React.ComponentProps<'div'>) {
  return <>{children}</>;
}

export { FormInput };
export type { FormInputProps };
