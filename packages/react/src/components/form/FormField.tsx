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
  controlId,
  description,
  disabled,
  error,
  group = false,
  label,
  ...props
}: FormFieldProps & { group?: boolean }) {
  const name = props.name;
  const state = useFieldState({ disabled, error, name });

  // The label focuses the control by this id; `useId` keeps it unique across
  // forms and rows.
  const generatedControlId = React.useId();
  const labelId = React.useId();

  const contextValue = React.useMemo(
    // A group's rows each keep their own id.
    () => ({
      controlId: group ? undefined : (controlId ?? generatedControlId),
      disabled: state.disabled,
      name,
    }),
    [controlId, generatedControlId, group, name, state.disabled],
  );

  return (
    <Field.Root
      className={cn(styles.base(), className)}
      data-slot="field"
      disabled={state.disabled}
      // React Hook Form files a group's row errors under the group's name, so a group is invalid
      // only when it has a message of its own.
      invalid={group ? Boolean(state.errorMessage) : state.invalid}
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
          <FormLabel htmlFor={contextValue.controlId}>{label}</FormLabel>
        )
      ) : null}
      <FormFieldContext.Provider value={contextValue}>{children}</FormFieldContext.Provider>
      {description ? <FormDescription>{description}</FormDescription> : null}
      {state.errorMessage ? <FormError match>{state.errorMessage}</FormError> : null}
    </Field.Root>
  );
}

export { FormField, FormFieldRoot };
export type { FormFieldProps };
