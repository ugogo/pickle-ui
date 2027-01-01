'use client';

import * as React from 'react';

import { type BoundProps, useFieldInput } from './form.context';
import { Input } from './input';

// Without `nativeInput`: the field labels its control through Base UI.
type FormInputProps = Omit<BoundProps<React.ComponentProps<typeof Input>>, 'nativeInput'>;

function FormInput(props: FormInputProps) {
  return <Input {...props} {...useFieldInput(props)} />;
}

export { FormInput };
export type { FormInputProps };
