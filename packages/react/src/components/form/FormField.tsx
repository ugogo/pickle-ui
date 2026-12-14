'use client';

import { Field } from '@base-ui/react/field';
import * as React from 'react';
import { get, useFormState } from 'react-hook-form';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { InsideFieldContext } from '../helpers/field';
import { FormFieldContext, useFormMethods } from './Form.context';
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
  controlId: controlIdProp,
  description,
  disabled: disabledProp,
  error,
  group = false,
  label,
  ...props
}: FormFieldProps & { group?: boolean }) {
  const parent = React.useContext(FormFieldContext);
  const { control } = useFormMethods();
  const name = props.name;

  // `getFieldState` would also subscribe to the dirty, touched and validating
  // states, and React Hook Form sends the last one to every field.
  const { disabled: formDisabled, errors } = useFormState({
    control,
    disabled: !name,
    name,
  });

  const fieldError = name ? get(errors, name) : undefined;
  const errorMessage = error ?? getErrorMessage(fieldError);
  // React Hook Form files a group's row errors under the group's name, so a group is invalid
  // only when it has a message of its own.
  const invalid = Boolean(group ? errorMessage : (error ?? fieldError));
  const disabled = Boolean(disabledProp || parent?.disabled || formDisabled);

  // Unlike coss, the field names its control's id, so a label works without one; `useId` keeps it
  // unique across forms and rows.
  const generatedControlId = React.useId();
  const [ownControlId, setOwnControlId] = React.useState<string>();
  const controlId = ownControlId ?? controlIdProp ?? generatedControlId;
  const labelId = React.useId();

  const contextValue = React.useMemo(
    // A group's rows each keep their own id.
    () => ({
      controlId: group ? undefined : (controlIdProp ?? generatedControlId),
      disabled,
      name,
      setOwnControlId: group ? undefined : setOwnControlId,
    }),
    [controlIdProp, disabled, generatedControlId, group, name],
  );

  return (
    <Field.Root
      className={cn(styles.base(), className)}
      data-slot="field"
      disabled={disabled}
      invalid={invalid}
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
      <InsideFieldContext.Provider value>
        <FormFieldContext.Provider value={contextValue}>{children}</FormFieldContext.Provider>
      </InsideFieldContext.Provider>
      {description ? <FormDescription>{description}</FormDescription> : null}
      {errorMessage ? <FormError match>{errorMessage}</FormError> : null}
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
