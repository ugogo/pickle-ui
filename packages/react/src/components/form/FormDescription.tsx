'use client';

import { Field } from '@base-ui/react/field';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';

const formDescription = tv({
  slots: {
    root: 'text-muted-foreground text-sm',
  },
});

const styles = formDescription();

type FormDescriptionProps = React.ComponentProps<typeof Field.Description>;

function FormDescription({ className, ...props }: FormDescriptionProps) {
  return (
    <Field.Description
      className={cn(styles.root(), className)}
      data-slot="field-description"
      {...props}
    />
  );
}

export { FormDescription };
export type { FormDescriptionProps };
