'use client';

import * as React from 'react';

import {
  FormInputGroupContext,
  useFieldControl,
  useFieldRegistration,
  type WithoutAriaInvalid,
} from './Form.context';
import { Input } from './Input';
import { InputGroupInput } from './InputGroup';

// Without `nativeInput`: the field labels its control through Base UI.
type FormInputProps = Omit<WithoutAriaInvalid<React.ComponentProps<typeof Input>>, 'nativeInput'>;

function FormInput({ name, ...props }: FormInputProps) {
  const isInsideInputGroup = React.useContext(FormInputGroupContext);
  const registration = useFieldRegistration(name);
  const controlProps = useFieldControl({ disabled: props.disabled, name: registration.name });

  const InputComponent = isInsideInputGroup ? InputGroupInput : Input;

  return <InputComponent {...props} {...registration} {...controlProps} />;
}

export { FormInput };
export type { FormInputProps };
