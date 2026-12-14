'use client';

import * as React from 'react';

import { useFieldControl, useFieldRegistration, type WithoutAriaInvalid } from './Form.context';
import { Textarea } from './Textarea';

type FormTextareaProps = WithoutAriaInvalid<React.ComponentProps<typeof Textarea>>;

function FormTextarea({ id, name, ...props }: FormTextareaProps) {
  const registration = useFieldRegistration(name);
  const controlProps = useFieldControl({ disabled: props.disabled, id, name: registration.name });

  return <Textarea {...props} {...registration} {...controlProps} />;
}

export { FormTextarea };
export type { FormTextareaProps };
