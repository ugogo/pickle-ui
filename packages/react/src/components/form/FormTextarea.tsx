'use client';

import * as React from 'react';

import { type BoundProps, useFieldInput } from './Form.context';
import { Textarea } from './Textarea';

type FormTextareaProps = BoundProps<React.ComponentProps<typeof Textarea>>;

function FormTextarea(props: FormTextareaProps) {
  return <Textarea {...props} {...useFieldInput(props)} />;
}

export { FormTextarea };
export type { FormTextareaProps };
