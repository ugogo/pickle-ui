import { isValidElement, type ReactNode, useId, useState } from 'react';
import { get, useFormState } from 'react-hook-form';
import { View } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';
import { FormFieldContext, type FormFieldContextValue, useFormMethods } from './Form.context';
import { FormDescription } from './FormDescription';
import { FormError } from './FormError';
import { FormLabel } from './FormLabel';

const formField = tv({
  slots: {
    base: 'gap-2',
  },
});

const styles = formField();

export type FormFieldProps = Omit<React.ComponentProps<typeof View>, 'children'> & {
  children: ReactNode;
  description?: ReactNode;
  /** Replaces the error message React Hook Form holds for the field. */
  error?: ReactNode;
  /**
   * Names the control and focuses the field's first input when pressed, like the web's `<label>`.
   * VoiceOver only reads a string: with an element, give the control an `accessibilityLabel`.
   */
  label?: ReactNode;
  name?: string;
};

/**
 * A labelled field bound to `name`, like the web `Form.Field`:
 * the label, the control, its description, then its error.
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
    name,
  });
  const errorMessage = error || getErrorMessage(name && get(errors, name));
  const labelId = useId();
  const labelProps = label
    ? {
        accessibilityLabel: typeof label === 'string' ? label : undefined,
        'aria-labelledby': labelId,
      }
    : undefined;
  const [inputs] = useState<FormFieldContextValue['inputs']>(() => new Map());

  return (
    <View className={cn(styles.base(), className)} {...props}>
      {label ? (
        <FormLabel nativeID={labelId} onPress={() => [...inputs.values()].find(Boolean)?.focus()}>
          {label}
        </FormLabel>
      ) : null}
      <FormFieldContext value={{ inputs, invalid: Boolean(error), labelProps, name }}>
        {children}
      </FormFieldContext>
      {description ? <FormDescription>{description}</FormDescription> : null}
      {errorMessage ? <FormError>{errorMessage}</FormError> : null}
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
