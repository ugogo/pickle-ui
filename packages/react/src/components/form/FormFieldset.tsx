'use client';

import { Fieldset } from '@base-ui/react/fieldset';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { field } from '../styles/field';
import { Text } from '../Text';
import { FormFieldsetDisabledContext, useFieldState } from './Form.context';

const formFieldset = tv({
  slots: {
    // Browsers size a fieldset to its content at least. Rows sit as close to the legend as a
    // control to its label; whole fields need more room.
    base: 'grid min-w-0 gap-2 has-[>[data-slot=field]]:gap-4',
    description: 'text-muted-foreground text-sm',
    error: 'text-destructive text-sm',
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
  const state = useFieldState({ disabled, error, name });
  const descriptionId = React.useId();
  const errorId = React.useId();

  const describedBy = [
    props['aria-describedby'],
    description ? descriptionId : undefined,
    state.errorMessage ? errorId : undefined,
  ];

  return (
    <Fieldset.Root
      className={cn(styles.base(), className)}
      data-slot="fieldset"
      disabled={state.disabled}
      {...props}
      aria-describedby={describedBy.filter(Boolean).join(' ') || undefined}
    >
      {legend ? (
        <Fieldset.Legend className={styles.legend()} data-slot="fieldset-legend">
          {legend}
        </Fieldset.Legend>
      ) : null}
      <FormFieldsetDisabledContext.Provider value={state.disabled}>
        {children}
      </FormFieldsetDisabledContext.Provider>
      {description ? (
        <Text className={styles.description()} data-slot="fieldset-description" id={descriptionId}>
          {description}
        </Text>
      ) : null}
      {state.errorMessage ? (
        <Text as="div" className={styles.error()} data-slot="fieldset-error" id={errorId}>
          {state.errorMessage}
        </Text>
      ) : null}
    </Fieldset.Root>
  );
}

export { FormFieldset };
export type { FormFieldsetProps };
