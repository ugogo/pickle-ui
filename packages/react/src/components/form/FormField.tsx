'use client';

import { Field } from '@base-ui/react/field';
import * as React from 'react';
import { get, useFormState } from 'react-hook-form';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { FormFieldContext, useFormMethods } from './Form.context';
import { FormDescription } from './FormDescription';
import { FormError } from './FormError';
import { FormLabel } from './FormLabel';

const formField = tv({
  slots: {
    root: 'grid gap-2',
  },
});

const styles = formField();

type FormFieldProps = Omit<React.ComponentProps<typeof Field.Root>, 'children'> & {
  children: React.ReactNode;
  controlId?: string;
  description?: React.ReactNode;
  error?: React.ReactNode;
  label?: React.ReactNode;
};

function FormField(props: FormFieldProps) {
  return <FormFieldRoot {...props} />;
}

// Shared by Form.Field and Form.GroupField, which sets `group`.
function FormFieldRoot({
  children,
  className,
  controlId: controlIdProp,
  description,
  error,
  group = false,
  label,
  ...props
}: FormFieldProps & { group?: boolean }) {
  const { control } = useFormMethods();
  const name = props.name;

  // `getFieldState` would also subscribe to the dirty, touched and validating
  // states, and React Hook Form sends the last one to every field.
  const { errors } = useFormState({
    control,
    disabled: !name,
    exact: true,
    name,
  });

  const errorMessage = error ?? getErrorMessage(name && get(errors, name));
  // The label focuses the control by this id; `useId` keeps it unique across
  // forms and rows.
  const generatedControlId = React.useId();
  const controlId = controlIdProp ?? generatedControlId;
  const labelId = React.useId();

  const contextValue = React.useMemo(
    // A group's rows each keep their own id.
    () => ({ controlId: group ? undefined : controlId, name }),
    [controlId, group, name],
  );

  return (
    <Field.Root
      className={cn(styles.root(), className)}
      data-slot="field"
      {...(group && {
        'aria-labelledby': label ? labelId : undefined,
        role: 'group',
      })}
      {...props}
    >
      {label ? (
        group ? (
          // Names the group; there is no single control to point to.
          <FormLabel id={labelId} nativeLabel={false} render={<span />}>
            {label}
          </FormLabel>
        ) : (
          <FormLabel htmlFor={controlId}>{label}</FormLabel>
        )
      ) : null}
      <FormFieldContext.Provider value={contextValue}>{children}</FormFieldContext.Provider>
      {errorMessage ? (
        <FormError match>{errorMessage}</FormError>
      ) : description ? (
        <FormDescription>{description}</FormDescription>
      ) : null}
    </Field.Root>
  );
}

function getErrorMessage(error: unknown): React.ReactNode {
  if (!error || typeof error !== 'object') {
    return undefined;
  }

  const message = (error as { message?: unknown }).message;

  if (React.isValidElement(message) || typeof message === 'string' || typeof message === 'number') {
    return message;
  }

  return undefined;
}

export { FormField, FormFieldRoot };
export type { FormFieldProps };
