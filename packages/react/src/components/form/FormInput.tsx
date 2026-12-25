'use client';

import * as React from 'react';

import { useFieldInput, type WithoutAriaInvalid } from './Form.context';
import { Input } from './Input';

// Without `nativeInput`: the field labels its control through Base UI.
type FormInputProps = Omit<WithoutAriaInvalid<React.ComponentProps<typeof Input>>, 'nativeInput'>;

function FormInput(props: FormInputProps) {
  return <Input {...props} {...useFieldInput(props)} />;
}

export { FormInput };
export type { FormInputProps };
