'use client';

import { Field } from '@base-ui/react/field';
import { formStyles } from '@pickle-ui/core/styles/form';
import * as React from 'react';

import { cn } from '../../lib/utils';
import { FormFieldContext, useFieldState } from './Form.context';
import { FormDescription } from './FormDescription';
import { FormError } from './FormError';
import { FormLabel } from './FormLabel';

const styles = formStyles();

type FormFieldProps = Omit<React.ComponentProps<typeof Field.Root>, 'children'> & {
  children: React.ReactNode;
  description?: React.ReactNode;
  error?: React.ReactNode;
  label?: React.ReactNode;
};

/** One value and its one control. Several go in a `Form.Fieldset`. */
function FormField({
  children,
  className,
  description,
  disabled,
  error,
  label,
  ...props
}: FormFieldProps) {
  const fieldState = useFieldState({ disabled, error, name: props.name });
  const hasError = Boolean(fieldState.errorMessage);
  // The last message, kept so it can fade out after the error clears.
  const [lastError, setLastError] = React.useState(fieldState.errorMessage);
  if (hasError && fieldState.errorMessage !== lastError) {
    setLastError(fieldState.errorMessage);
  }

  return (
    <Field.Root
      // Flex, not grid: a grid row can't shrink below 0, so the error's negative margin could not
      // close the gap above it while it leaves.
      className={cn(styles.field(), className)}
      data-slot="form-field"
      disabled={fieldState.disabled}
      invalid={fieldState.invalid}
      {...props}
    >
      {label ? <FormLabel>{label}</FormLabel> : null}
      <FormFieldContext.Provider value={fieldState}>{children}</FormFieldContext.Provider>
      {description ? <FormDescription>{description}</FormDescription> : null}
      {lastError ? <FormError match={hasError}>{lastError}</FormError> : null}
    </Field.Root>
  );
}

/** Base UI marks the items of a group invalid through a field, so a group outside one gets its own. */
function FormGroupField({
  children,
  invalid,
}: {
  children: React.ReactElement<Record<string, unknown>>;
  invalid?: boolean;
}) {
  const field = React.useContext(FormFieldContext);

  return field ? children : <Field.Root invalid={invalid} render={children} />;
}

export { FormField, FormGroupField };
export type { FormFieldProps };
