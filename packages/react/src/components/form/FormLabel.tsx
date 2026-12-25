import { Field } from '@base-ui/react/field';
import * as React from 'react';

import { cnState } from '../../lib/utils';
import { field } from '../styles/field';

type FormLabelProps = React.ComponentProps<typeof Field.Label>;

function FormLabel({ className, ...props }: FormLabelProps) {
  return (
    <Field.Label className={cnState(field.label, className)} data-slot="field-label" {...props} />
  );
}

export { FormLabel };
export type { FormLabelProps };
