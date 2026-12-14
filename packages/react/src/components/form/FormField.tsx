'use client';

import { Field } from '@base-ui/react/field';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { FormFieldContext, useFieldState } from './Form.context';
import { FormDescription } from './FormDescription';
import { FormError } from './FormError';
import { FormLabel } from './FormLabel';

const formField = tv({
  slots: {
    base: 'grid gap-2',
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
  const name = props.name;
  const state = useFieldState({ disabled, error, name });

  const contextValue = React.useMemo(
    () => ({ disabled: state.disabled, name }),
    [name, state.disabled],
  );

  return (
    <Field.Root
      className={cn(styles.base(), className)}
      data-slot="field"
      disabled={state.disabled}
      invalid={state.invalid}
      {...props}
    >
      {label ? <FormLabel>{label}</FormLabel> : null}
      <FormFieldContext.Provider value={contextValue}>{children}</FormFieldContext.Provider>
      {description ? <FormDescription>{description}</FormDescription> : null}
      {state.errorMessage ? <FormError match>{state.errorMessage}</FormError> : null}
    </Field.Root>
  );
}

export { FormField };
export type { FormFieldProps };
