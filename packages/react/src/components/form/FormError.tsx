'use client';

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
    // Out of the layout while empty: a row, a grid or a gap of the app's would make room for it.
    region: '-mt-2 empty:absolute [[data-slot=form-field]~&]:-mt-4',
    regionError: 'mt-0 [[data-slot=form-field]~*>&]:before:h-4',
  },
});

const styles = formError();

type FormErrorProps = React.ComponentProps<typeof Field.Error>;

function FormError({ className, ...props }: FormErrorProps) {
  return (
    <Field.Error
      aria-live="polite"
      className={cn(styles.error(), className)}
      data-slot="form-error"
      {...props}
    />
  );
}

/**
 * The error of a `Form.Field` or a `Form.Fieldset`. Its live region is there before the message,
 * since screen readers miss one that appears with its text.
 */
function FormErrorRegion({
  message,
  standalone = false,
  ...props
}: Omit<FormErrorProps, 'children' | 'className' | 'match'> & {
  message: React.ReactNode;
  /** Outside a field. Base UI's error needs one, so the region is its own. */
  standalone?: boolean;
}) {
  const Region = standalone ? Field.Root : 'div';
  const hasError = Boolean(message);
  // The last message, kept so it can fade out after the error clears.
  const [lastError, setLastError] = React.useState(message);
  if (hasError && message !== lastError) {
    setLastError(message);
  }

  return (
    <Region aria-live="polite" className={styles.region()}>
      {lastError ? (
        <FormError
          {...props}
          aria-live={undefined}
          className={styles.regionError()}
          match={hasError}
        >
          {lastError}
        </FormError>
      ) : null}
    </Region>
  );
}

export { FormError, FormErrorRegion };
export type { FormErrorProps };
