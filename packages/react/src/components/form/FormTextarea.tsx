'use client';

import * as React from 'react';

import { useFieldInput, type WithoutAriaInvalid } from './Form.context';
import { Textarea } from './Textarea';

type FormTextareaProps = WithoutAriaInvalid<React.ComponentProps<typeof Textarea>>;

function FormTextarea(props: FormTextareaProps) {
  return <Textarea {...props} {...useFieldInput(props)} />;
}

export { FormTextarea };
export type { FormTextareaProps };
