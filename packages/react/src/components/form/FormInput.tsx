'use client';

import * as React from 'react';

import { useFieldControl, useFieldRegistration, type WithoutAriaInvalid } from './Form.context';
import { Input } from './Input';

// Without `nativeInput`: the field labels its control through Base UI.
type FormInputProps = Omit<WithoutAriaInvalid<React.ComponentProps<typeof Input>>, 'nativeInput'>;

function FormInput({ name, ...props }: FormInputProps) {
  const registration = useFieldRegistration(name);
  const controlProps = useFieldControl({ disabled: props.disabled, name: registration.name });

  return <Input {...props} {...registration} {...controlProps} />;
}

export { FormInput };
export type { FormInputProps };
