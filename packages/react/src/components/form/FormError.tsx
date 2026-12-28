import { Field } from '@base-ui/react/field';
import { formStyles } from '@pickle-ui/core/styles/form';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';

const formError = tv({
  extend: formStyles,
  slots: {
    error: [
      'overflow-hidden',
      // The field's gap moves into the error, so it opens and closes with the message.
      '-mt-2 before:block before:h-2',
      // Browsers without `interpolate-size` show and hide the space at once.
      '[interpolate-size:allow-keywords] transition-[height,opacity]',
      'ease-out-strong',
      // The space opens, then the text fades in; leaving, the text fades before the space closes.
      'duration-[var(--duration-long),var(--duration-normal)] delay-[0ms,50ms]',
      'data-ending-style:duration-[var(--duration-normal),75ms]',
      'data-ending-style:delay-[50ms,0ms]',
      // `starting:`, not `data-starting-style`: Base UI skips that one when the error mounts open.
      'starting:opacity-0 data-ending-style:opacity-0',
      // With reduced motion, a fade only.
      'motion-safe:starting:h-0 motion-safe:data-ending-style:h-0',
    ],
  },
});

const styles = formError();

type FormErrorProps = React.ComponentProps<typeof Field.Error>;

function FormError({ className, ...props }: FormErrorProps) {
  return (
    <Field.Error className={cn(styles.error(), className)} data-slot="field-error" {...props} />
  );
}

export { FormError };
export type { FormErrorProps };
