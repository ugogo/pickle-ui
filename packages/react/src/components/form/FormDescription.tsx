import { Field } from '@base-ui/react/field';
import { formStyles } from '@pickle-ui/core/styles/form';
import * as React from 'react';

import { cn } from '../../lib/utils';

const styles = formStyles();

type FormDescriptionProps = React.ComponentProps<typeof Field.Description>;

function FormDescription({ className, ...props }: FormDescriptionProps) {
  return (
    <Field.Description
      className={cn(styles.description(), className)}
      data-slot="field-description"
      {...props}
    />
  );
}

export { FormDescription };
export type { FormDescriptionProps };
