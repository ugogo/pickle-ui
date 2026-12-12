import { isValidElement, type ReactNode, type RefObject, useId, useMemo, useRef } from 'react';
import { useFormState } from 'react-hook-form';
import { View } from 'react-native';

import { cn } from '../../lib/cn';
import { FormFieldContext, useFormMethods } from './Form.context';
import { FormDescription } from './FormDescription';
import { FormError } from './FormError';
import { FormLabel } from './FormLabel';

export type FormFieldProps = Omit<React.ComponentProps<typeof View>, 'children'> & {
  children: ReactNode;
  description?: ReactNode;
  /** Replaces the error message React Hook Form holds for the field. */
  error?: ReactNode;
  /** Names the control and focuses it when pressed, like the web's `<label>`. */
  label?: ReactNode;
  name?: string;
};

type ControlRef = RefObject<null | { focus: () => void }>;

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
  const { control, getFieldState } = useFormMethods();

  const formState = useFormState({
    control,
    disabled: !name,
    exact: true,
    name,
  });

  const fieldError = name ? getFieldState(name, formState).error : undefined;
  const errorMessage = error ?? getErrorMessage(fieldError);
  const labelId = useId();
  const controlsRef = useRef<ControlRef[]>([]);

  const context = useMemo(
    () => ({
      label,
      labelId: label ? labelId : undefined,
      name,
      registerControl: (controlRef: ControlRef) => {
        controlsRef.current.push(controlRef);

        return () => {
          controlsRef.current = controlsRef.current.filter((ref) => ref !== controlRef);
        };
      },
    }),
    [label, labelId, name],
  );

  return (
    <View className={cn('gap-2', className)} {...props}>
      {label ? (
        <FormLabel nativeID={labelId} onPress={() => controlsRef.current[0]?.current?.focus()}>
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
