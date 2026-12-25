import type { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';

import * as React from 'react';
import {
  get,
  useController,
  useFormContext,
  type UseFormReturn,
  useFormState,
} from 'react-hook-form';

type FieldControlOptions = {
  /** The control's own `disabled`. */
  disabled?: boolean;
  /** The form value whose errors mark the control invalid. Defaults to the field's. */
  name?: string;
};

type FieldStateOptions = {
  /** The field's or control's own `disabled`. */
  disabled?: boolean;
  /** A message that replaces React Hook Form's. */
  error?: React.ReactNode;
  name?: string;
};

/** What a `Form.Field` publishes for the control inside it. */
type FormFieldContextValue = {
  disabled?: boolean;
  name?: string;
};

type WithoutAriaInvalid<Props> = Omit<Props, 'aria-invalid'> & {
  'aria-invalid'?: never;
};

/**
 * What a control made of parts publishes for the part that takes the focus: the
 * root binds the value, and that part shows the error and reports the blur.
 */
const FormControlContext = React.createContext<null | { name: string; onBlur: () => void }>(null);

const FormFieldContext = React.createContext<FormFieldContextValue | null>(null);

/** What a `Form.Fieldset` publishes for the fields and controls inside it. */
const FormFieldsetContext = React.createContext<null | { disabled: boolean }>(null);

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

/**
 * The `aria-invalid` and `disabled` of a field's control. React Hook Form tracks field state but
 * attaches neither to a custom control.
 */
function useFieldControl(props: FieldControlOptions = {}) {
  const field = React.useContext(FormFieldContext);
  const { disabled, invalid } = useFieldState({
    disabled: props.disabled,
    name: props.name ?? field?.name,
  });

  return {
    // Left out rather than `undefined`, which would erase the field's own `aria-invalid`.
    ...(invalid ? { 'aria-invalid': true as const } : {}),
    disabled,
  };
}

/** Registers an uncontrolled control, such as a native input, under the field's name. */
function useFieldRegistration(name?: string) {
  return useFormMethods().register(useRequiredFieldName(name));
}

/**
 * Whether a field or a control is disabled or invalid, and its error message. The one place that
 * merges its own props with the enclosing `Form.Field`, `Form.Fieldset` and the form.
 */
function useFieldState({ disabled, error, name }: FieldStateOptions) {
  const field = React.useContext(FormFieldContext);
  const fieldset = React.useContext(FormFieldsetContext);
  const { control } = useFormMethods();

  // `getFieldState` would also subscribe to the dirty, touched and validating
  // states, and React Hook Form sends the last one to every field.
  const formState = useFormState({
    control,
    disabled: !name,
    name,
  });

  const fieldError: unknown = name ? get(formState.errors, name) : undefined;

  return {
    disabled: Boolean(disabled || field?.disabled || fieldset?.disabled || formState.disabled),
    errorMessage: error ?? getErrorMessage(fieldError),
    invalid: Boolean(error ?? fieldError),
    name,
  };
}

/** The props that bind a `Checkbox` or a `Switch` to the form value under its name. */
function useFieldToggle({ name, ...props }: CheckboxPrimitive.Root.Props) {
  const field = useFieldValue({ defaultValue: props.defaultChecked ?? false, name });
  const controlProps = useFieldControl({ disabled: props.disabled, name: field.name });

  return {
    ...controlProps,
    checked: Boolean(field.value),
    inputRef: field.ref,
    name: field.name,
    onBlur: (event) => {
      field.onBlur();
      props.onBlur?.(event);
    },
    onCheckedChange: (checked, eventDetails) => {
      field.onChange(checked);
      props.onCheckedChange?.(checked, eventDetails);
    },
  } satisfies CheckboxPrimitive.Root.Props;
}

/** The form value behind a controlled control, under the field's name. */
function useFieldValue(props: { defaultValue?: unknown; name?: string }) {
  const { control } = useFormMethods();
  const name = useRequiredFieldName(props.name);

  const { field } = useController({
    control,
    defaultValue: props.defaultValue,
    name,
  });

  return field;
}

function useFormMethods() {
  const methods = useFormContext() as null | UseFormReturn;

  if (!methods) {
    throw new Error('Form components must be rendered inside <Form form={form}>.');
  }

  return methods;
}

function useRequiredFieldName(name?: string) {
  const field = React.useContext(FormFieldContext);
  const fieldName = name ?? field?.name;

  if (!fieldName) {
    throw new Error('A form control requires a name prop or a parent <Form.Field name="...">.');
  }

  return fieldName;
}

export {
  FormControlContext,
  FormFieldContext,
  FormFieldsetContext,
  useFieldControl,
  useFieldRegistration,
  useFieldState,
  useFieldToggle,
  useFieldValue,
  useFormMethods,
};
export type { FormFieldContextValue, WithoutAriaInvalid };
