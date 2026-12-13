'use client';

import { Field } from '@base-ui/react/field';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';

const formError = tv({
  base: 'text-destructive text-sm',
});

type FormErrorProps = React.ComponentProps<typeof Field.Error>;

function FormError({ className, ...props }: FormErrorProps) {
  return <Field.Error className={cn(formError(), className)} data-slot="field-error" {...props} />;
}

export { FormError };
export type { FormErrorProps };
