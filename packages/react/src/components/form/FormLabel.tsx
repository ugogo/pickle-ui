'use client';

import { Field } from '@base-ui/react/field';
import * as React from 'react';

import { cn } from '../../lib/utils';
import { fieldLabel } from '../_internal/field-styles';

type FormLabelProps = React.ComponentProps<typeof Field.Label>;

function FormLabel({ className, ...props }: FormLabelProps) {
  return <Field.Label className={cn(fieldLabel, className)} data-slot="field-label" {...props} />;
}

export { FormLabel };
export type { FormLabelProps };
