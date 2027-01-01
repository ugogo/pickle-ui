'use client';

import { Field } from '@base-ui/react/field';
import { formStyles } from '@pickle-ui/core/styles/form';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { FormDescription } from './form-description';
import { FormErrorRegion } from './form-error';
import { FormLabel } from './form-label';
import { FormFieldContext, useFieldState } from './form.context';

const formField = tv({
  extend: formStyles,
  slots: {
    // Its own gap, not the one of a fieldset around it.
    field: 'group/form-field [--form-gap:--spacing(2)]',
  },
});

const styles = formField();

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
      <FormFieldContext value={fieldState}>{children}</FormFieldContext>
      {description ? <FormDescription>{description}</FormDescription> : null}
      <FormErrorRegion message={fieldState.errorMessage} />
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
  const field = React.use(FormFieldContext);

  return field ? children : <Field.Root invalid={invalid} render={children} />;
}

export { FormField, FormGroupField };
export type { FormFieldProps };
