'use client';

import { Fieldset } from '@base-ui/react/fieldset';
import { formStyles } from '@pickle-ui/core/styles/form';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { field } from '../styles/field';
import { Text } from '../text';
import { FormErrorRegion } from './form-error';
import { FormFieldsetContext, useFieldState } from './form.context';

const formFieldset = tv({
  extend: formStyles,
  slots: {
    // Browsers size a fieldset to its content at least. Rows sit as close to the legend as a
    // control to its label; whole fields need more room.
    // Flex, not grid, for the same reason as `FormField`.
    base: [
      'flex min-w-0 flex-col gap-(--form-gap)',
      // A variable, so a `gap-*` in `className` wins. The error reads it too.
      '[--form-gap:--spacing(2)] holds-form-fields:[--form-gap:--spacing(4)]',
    ],
    legend: field.label,
  },
});

const styles = formFieldset();

type FormFieldsetProps = Omit<React.ComponentProps<typeof Fieldset.Root>, 'name'> & {
  description?: React.ReactNode;
  /** Replaces the error message React Hook Form holds for `name`. */
  error?: React.ReactNode;
  legend?: React.ReactNode;
  /** The form value whose error shows under the group, such as an array. */
  name?: string;
};

/**
 * Several values or controls under one legend. Unlike `Form.Field`, it gives them no name, id or
 * label: each `Form.Field` or control inside brings its own.
 */
function FormFieldset({
  children,
  className,
  description,
  disabled,
  error,
  legend,
  name,
  ...props
}: FormFieldsetProps) {
  const fieldState = useFieldState({ disabled, error, name });
  const hasError = Boolean(fieldState.errorMessage);
  const descriptionId = React.useId();
  const errorId = React.useId();

  const describedBy = [
    props['aria-describedby'],
    description && descriptionId,
    hasError && errorId,
  ];

  return (
    <Fieldset.Root
      className={cn(styles.base(), className)}
      data-slot="form-fieldset"
      disabled={fieldState.disabled}
      {...props}
      aria-describedby={describedBy.filter(Boolean).join(' ') || undefined}
    >
      {legend ? (
        <Fieldset.Legend className={styles.legend()} data-slot="form-fieldset-legend">
          {legend}
        </Fieldset.Legend>
      ) : null}
      <FormFieldsetContext value={fieldState}>{children}</FormFieldsetContext>
      {description ? (
        <Text
          className={styles.description()}
          data-slot="form-fieldset-description"
          id={descriptionId}
        >
          {description}
        </Text>
      ) : null}
      <FormErrorRegion
        data-slot="form-fieldset-error"
        id={errorId}
        message={fieldState.errorMessage}
        standalone
      />
    </Fieldset.Root>
  );
}

export { FormFieldset };
export type { FormFieldsetProps };
