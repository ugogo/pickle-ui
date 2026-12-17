'use client';

import { Field } from '@base-ui/react/field';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';

const formError = tv({
  slots: {
    base: [
      'grid grid-rows-[1fr] text-destructive text-sm',
      'transition-[grid-template-rows,margin,opacity] duration-150',
      'ease-[cubic-bezier(0.23,1,0.32,1)]',
      // Leaving is quicker than arriving: the user has fixed the value.
      'data-ending-style:duration-100',
      // `starting:`, not `data-starting-style`: Base UI skips that one when the error mounts open.
      'starting:opacity-0 data-ending-style:opacity-0',
      // The row and the field's gap open, so the fields below slide instead of jumping.
      // With reduced motion, they jump and the message only fades.
      'motion-safe:starting:-mt-2 motion-safe:starting:grid-rows-[0fr]',
      'motion-safe:data-ending-style:-mt-2',
      'motion-safe:data-ending-style:grid-rows-[0fr]',
    ],
    content: 'min-h-0 overflow-hidden',
  },
});

const styles = formError();

type FormErrorProps = React.ComponentProps<typeof Field.Error>;

function FormError({ className, ...props }: FormErrorProps) {
  return (
    <Field.Error
      className={cn(styles.base(), className)}
      data-slot="field-error"
      render={(errorProps) => (
        <div {...errorProps}>
          <div className={styles.content()}>{errorProps.children}</div>
        </div>
      )}
      {...props}
    />
  );
}

export { FormError };
export type { FormErrorProps };
