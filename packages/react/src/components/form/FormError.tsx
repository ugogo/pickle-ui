'use client';

import { Field } from '@base-ui/react/field';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';

const formError = tv({
  slots: {
    base: [
      'overflow-hidden text-destructive text-sm',
      // The field's gap moves into the error, so it opens and closes with the message.
      '-mt-2 before:block before:h-2',
      // One height transition; browsers without `interpolate-size` show and hide it at once.
      '[interpolate-size:allow-keywords] transition-[height] duration-150',
      'ease-[cubic-bezier(0.23,1,0.32,1)] data-ending-style:duration-100',
      // `starting:`, not `data-starting-style`: Base UI skips that one when the error mounts open.
      'motion-safe:starting:h-0 motion-safe:data-ending-style:h-0',
    ],
  },
});

const styles = formError();

type FormErrorProps = React.ComponentProps<typeof Field.Error>;

function FormError({ className, ...props }: FormErrorProps) {
  return (
    <Field.Error className={cn(styles.base(), className)} data-slot="field-error" {...props} />
  );
}

export { FormError };
export type { FormErrorProps };
