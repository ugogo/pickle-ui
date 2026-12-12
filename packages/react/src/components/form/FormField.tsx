'use client';

import { Field } from '@base-ui/react/field';
import * as React from 'react';
import { useFormState } from 'react-hook-form';

import { cn } from '../../lib/utils';
import { FormFieldContext, useFormMethods } from './Form.context';
import { FormDescription } from './FormDescription';
import { FormError } from './FormError';
import { FormLabel } from './FormLabel';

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

// A native label focuses its control through htmlFor/id. A control that asks
// for a plain one (`usePlainFieldLabel`) is named through aria-labelledby.
function FormFieldLabel({
  children,
  controlId,
  id,
  native,
}: {
  children: React.ReactNode;
  controlId: string;
  id: string;
  native: boolean;
}) {
  return native ? (
    <FormLabel htmlFor={controlId}>{children}</FormLabel>
  ) : (
    <FormLabel id={id} nativeLabel={false} render={<span />}>
      {children}
    </FormLabel>
  );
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
  const { control, getFieldState } = useFormMethods();
  const name = props.name;

  const formState = useFormState({
    control,
    disabled: !name,
    exact: true,
    name,
  });

  const fieldError = name ? getFieldState(name, formState).error : undefined;
  const errorMessage = error ?? getErrorMessage(fieldError);
  // The label focuses the control by this id; `useId` keeps it unique across
  // forms and rows.
  const generatedControlId = React.useId();
  const controlId = controlIdProp ?? generatedControlId;
  const labelId = React.useId();
  const [plainLabel, setPlainLabel] = React.useState(false);

  const contextValue = React.useMemo(
    // A group's rows each keep their own id.
    () => ({
      controlId: group ? undefined : controlId,
      name,
      setPlainLabel: group ? undefined : setPlainLabel,
    }),
    [controlId, group, name],
  );

  return (
    <Field.Root
      className={cn('grid gap-2', className)}
      data-slot="field"
      {...(group && {
        'aria-labelledby': label ? labelId : undefined,
        role: 'group',
      })}
      {...props}
    >
      {label ? (
        <FormFieldLabel controlId={controlId} id={labelId} native={!group && !plainLabel}>
          {label}
        </FormFieldLabel>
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
