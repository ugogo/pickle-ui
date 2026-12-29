import type { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';

import * as React from 'react';
import {
  get,
  useController,
  useFormContext,
  type UseFormReturn,
  useFormState,
} from 'react-hook-form';

import { composeRefs } from '../../lib/compose-refs';

/** The props of a control the form binds: it holds the value, and the error sets `aria-invalid`. */
type BoundProps<Props, Key extends string = 'value'> = Omit<Props, 'aria-invalid' | Key> &
  Partial<Record<'aria-invalid' | Key, never>>;

/** The props of an `Input` or a `Textarea` that its registration sets too. */
type FieldInputProps<Element> = {
  disabled?: boolean;
  name?: string;
  onBlur?: React.FocusEventHandler<Element>;
  onChange?: React.ChangeEventHandler<Element>;
  ref?: React.Ref<Element>;
};

type FieldStateOptions = {
  disabled?: boolean;
  /** A message that replaces React Hook Form's. */
  error?: React.ReactNode;
  name?: string;
};

/**
 * What a control made of parts publishes for the part that takes the focus: the
 * root binds the value, and that part shows the error and reports the blur.
 */
const FormControlContext = React.createContext<null | { name: string; onBlur: () => void }>(null);

/** What a `Form.Field` publishes for the control inside it. */
const FormFieldContext = React.createContext<null | { disabled?: boolean; name?: string }>(null);

/** What a `Form.Fieldset` publishes for the fields and controls inside it. */
const FormFieldsetContext = React.createContext<null | { disabled: boolean }>(null);

function getErrorMessage(error: unknown): React.ReactNode {
  if (!error || typeof error !== 'object') {
    return undefined;
  }

  const { message, root } = error as { message?: unknown; root?: unknown };

  if (React.isValidElement(message) || typeof message === 'string' || typeof message === 'number') {
    return message;
  }

  // An array whose rows are registered holds its own error there.
  return getErrorMessage(root);
}

/**
 * The `aria-invalid` and `disabled` of a field's control. React Hook Form tracks field state but
 * attaches neither to a custom control.
 */
function useFieldControl(props: Pick<FieldStateOptions, 'disabled' | 'name'>) {
  const { disabled, invalid } = useFieldState(props);

  return {
    // Left out rather than `undefined`, which would erase the field's own `aria-invalid`.
    ...(invalid ? { 'aria-invalid': true as const } : {}),
    disabled,
  };
}

/** The props that bind an `Input` or a `Textarea`, which hold their own value, to the form. */
function useFieldInput<Element extends HTMLInputElement | HTMLTextAreaElement>(
  props: FieldInputProps<Element>,
): FieldInputProps<Element> & { 'aria-invalid'?: true } {
  const registration = useFormMethods().register(useRequiredFieldName(props.name));
  const controlProps = useFieldControl({ disabled: props.disabled, name: registration.name });

  return {
    ...registration,
    ...controlProps,
    onBlur: (event) => {
      void registration.onBlur(event);
      props.onBlur?.(event);
    },
    onChange: (event) => {
      void registration.onChange(event);
      props.onChange?.(event);
    },
    ref: composeRefs(props.ref, registration.ref),
  };
}

/**
 * Whether a field or a control is disabled or invalid, and its error message. The one place that
 * merges its own props with the enclosing `Form.Field`, `Form.Fieldset` and the form.
 */
function useFieldState({ disabled, error, name }: FieldStateOptions) {
  const field = React.use(FormFieldContext);
  const fieldset = React.use(FormFieldsetContext);
  const { control, formState: form } = useFormMethods();

  // `getFieldState` would also subscribe to the dirty, touched and validating
  // states, and React Hook Form sends the last one to every field.
  const formState = useFormState({
    control,
    disabled: !name,
    name,
  });

  const fieldError: unknown = name ? get(formState.errors, name) : undefined;

  return {
    // `form`, not `formState`, which stops following the form without a name.
    disabled: Boolean(disabled || field?.disabled || fieldset?.disabled || form.disabled),
    errorMessage: error || getErrorMessage(fieldError),
    invalid: Boolean(error || fieldError),
    name,
  };
}

/** The props that bind a `Checkbox` or a `Switch` to the form value under its name. */
function useFieldToggle({ name, ...props }: CheckboxPrimitive.Root.Props) {
  const field = useFieldValue({
    defaultValue: props.defaultChecked ?? false,
    inputRef: props.inputRef,
    name,
  });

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
function useFieldValue(props: {
  defaultValue?: unknown;
  inputRef?: React.Ref<HTMLInputElement>;
  name?: string;
}) {
  const { control } = useFormMethods();
  const name = useRequiredFieldName(props.name);

  const { field } = useController({
    control,
    defaultValue: props.defaultValue,
    name,
  });

  return props.inputRef ? { ...field, ref: composeRefs(props.inputRef, field.ref) } : field;
}

function useFormMethods() {
  const methods = useFormContext() as null | UseFormReturn;

  if (!methods) {
    throw new Error('Form components must be rendered inside <Form form={form}>.');
  }

  return methods;
}

function useRequiredFieldName(name?: string) {
  const field = React.use(FormFieldContext);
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
  useFieldInput,
  useFieldState,
  useFieldToggle,
  useFieldValue,
};
export type { BoundProps };
