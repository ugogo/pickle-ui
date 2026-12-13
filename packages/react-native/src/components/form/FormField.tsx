import { isValidElement, type ReactNode, useId, useMemo, useState } from 'react';
import { get, useFormState } from 'react-hook-form';
import { View } from 'react-native';

import { tv } from '../../lib/tv';
import { FormFieldContext, type FormFieldContextValue, useFormMethods } from './Form.context';
import { FormDescription } from './FormDescription';
import { FormError } from './FormError';
import { FormLabel } from './FormLabel';

const formField = tv({
  slots: {
    root: 'gap-2',
  },
});

const styles = formField();

export type FormFieldProps = Omit<React.ComponentProps<typeof View>, 'children'> & {
  children: ReactNode;
  description?: ReactNode;
  /** Replaces the error message React Hook Form holds for the field. */
  error?: ReactNode;
  /** Names the control and focuses the field's first input when pressed, like the web's `<label>`. */
  label?: ReactNode;
  name?: string;
};

/**
 * A labelled field bound to `name`, like `Form.Field` in @pickle-ui/react:
 * the label, the control, then the field's error or its description.
 */
export function FormField({
  children,
  className,
  description,
  error,
  label,
  name,
  ...props
}: FormFieldProps) {
  const { control } = useFormMethods();
  // `getFieldState` would also subscribe to the dirty, touched and validating
  // states, and React Hook Form sends the last one to every field.
  const { errors } = useFormState({
    control,
    disabled: !name,
    exact: true,
    name,
  });
  const errorMessage = error ?? getErrorMessage(name && get(errors, name));
  const labelId = useId();
  const [inputs] = useState<FormFieldContextValue['inputs']>(() => new Map());
  const context = useMemo(
    () => ({
      inputs,
      label,
      labelId: label ? labelId : undefined,
      name,
    }),
    [inputs, label, labelId, name],
  );

  return (
    <View className={styles.root({ className })} {...props}>
      {label ? (
        <FormLabel nativeID={labelId} onPress={() => [...inputs.values()].find(Boolean)?.focus()}>
          {label}
        </FormLabel>
      ) : null}
      <FormFieldContext value={context}>{children}</FormFieldContext>
      {errorMessage ? (
        <FormError>{errorMessage}</FormError>
      ) : description ? (
        <FormDescription>{description}</FormDescription>
      ) : null}
    </View>
  );
}

function getErrorMessage(error: unknown): ReactNode {
  if (!error || typeof error !== 'object') return undefined;

  const message = (error as { message?: unknown }).message;

  return isValidElement(message) || typeof message === 'string' || typeof message === 'number'
    ? message
    : undefined;
}
