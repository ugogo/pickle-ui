'use client';

import * as React from 'react';

import { type BoundProps, useFieldInput } from './form.context';
import { Textarea } from './textarea';

type FormTextareaProps = BoundProps<React.ComponentProps<typeof Textarea>>;

function FormTextarea(props: FormTextareaProps) {
  return <Textarea {...props} {...useFieldInput(props)} />;
}

export { FormTextarea };
export type { FormTextareaProps };
