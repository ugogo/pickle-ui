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
  /** Used when the field has no id to give. */
  id?: string;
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
  /** The id the field's label points to. A group field has none: its rows keep their own. */
  controlId?: string;
  /** A disabled field disables the fields nested in it. */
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

/**
 * Set inside `Form.InputGroup`, where `Form.Input` renders `InputGroup.Input`.
 * The first input is the field's control; the others each stand in their own.
 */
const FormInputGroupContext = React.createContext<'field-control' | 'own-field' | undefined>(
  undefined,
);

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
 * The `id`, `aria-invalid` and `disabled` of the element a field's label points to. React Hook
 * Form tracks field state but attaches none of them to a custom control.
 */
function useFieldControl({ disabled: disabledProp, id, name: nameProp }: FieldControlOptions = {}) {
  const field = React.useContext(FormFieldContext);
  const { disabled, invalid } = useFieldState({
    disabled: disabledProp,
    name: nameProp ?? field?.name,
  });

  return {
    // Left out rather than `undefined`, which would erase the field's own `aria-invalid`.
    ...(invalid ? { 'aria-invalid': true as const } : {}),
    disabled,
    id: field?.controlId ?? id,
  };
}

/** Registers an uncontrolled control, such as a native input, under the field's name. */
function useFieldRegistration(nameProp?: string) {
  const name = useRequiredFieldName(nameProp);

  return useFormMethods().register(name);
}

/**
 * Whether a field or a control is disabled or invalid, and its error message. The one place that
 * merges its own props with the enclosing `Form.Field` and the form.
 */
function useFieldState({ disabled, error, name }: FieldStateOptions) {
  const field = React.useContext(FormFieldContext);
  const { control } = useFormMethods();

  // `getFieldState` would also subscribe to the dirty, touched and validating
  // states, and React Hook Form sends the last one to every field.
  const { disabled: formDisabled, errors } = useFormState({
    control,
    disabled: !name,
    name,
  });

  const fieldError: unknown = name ? get(errors, name) : undefined;

  return {
    disabled: Boolean(disabled || field?.disabled || formDisabled),
    errorMessage: error ?? getErrorMessage(fieldError),
    invalid: Boolean(error ?? fieldError),
  };
}

/** The form value behind a controlled control, under the field's name. */
function useFieldValue({
  defaultValue,
  name: nameProp,
}: {
  defaultValue?: unknown;
  name?: string;
}) {
  const { control } = useFormMethods();
  const name = useRequiredFieldName(nameProp);

  const { field } = useController({
    control,
    defaultValue,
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
  FormInputGroupContext,
  useFieldControl,
  useFieldRegistration,
  useFieldState,
  useFieldValue,
  useFormMethods,
};
export type { FormFieldContextValue, WithoutAriaInvalid };
