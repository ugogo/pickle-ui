import {
  createContext,
  isValidElement,
  type ReactNode,
  type RefObject,
  use,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
} from 'react';
import { useController, useFormContext, type UseFormReturn } from 'react-hook-form';
import { type TextInput } from 'react-native';

export type FormFieldContextValue = {
  /** The text inputs in the field, in order: its label focuses the first one. */
  inputs: Set<RefObject<null | TextInputInstance>>;
  /** The field's label, used as its control's accessibility label when it is text. */
  label?: ReactNode;
  /** The `nativeID` of the field's label, for `aria-labelledby`. */
  labelId?: string;
  name?: string;
};

type TextInputInstance = React.ComponentRef<typeof TextInput>;

type TextInputProps = React.ComponentProps<typeof TextInput>;

export const FormFieldContext = createContext<FormFieldContextValue | null>(null);

/** True inside `Form.InputGroup`, where `Form.Input` renders `InputGroup.Input`. */
export const FormInputGroupContext = createContext(false);

/** Submits the form, like pressing a submit button or Enter on the web. */
export const FormSubmitContext = createContext<() => void>(() => {});

export function getErrorMessage(error: unknown): ReactNode {
  if (!error || typeof error !== 'object') return undefined;

  const message = (error as { message?: unknown }).message;

  return isValidElement(message) || typeof message === 'string' || typeof message === 'number'
    ? message
    : undefined;
}

/** Labels a control with its field's label, unless its own props already do. */
export function useFieldLabel(props: {
  accessibilityLabel?: string;
  'aria-label'?: string;
  label?: ReactNode;
}) {
  const field = use(FormFieldContext);

  if (props.label || props.accessibilityLabel || props['aria-label']) return undefined;

  return {
    accessibilityLabel: typeof field?.label === 'string' ? field.label : undefined,
    'aria-labelledby': field?.labelId,
  };
}

/**
 * Binds a text input to its form value and names it by the field's label.
 * The binding's other props pass through.
 */
export function useFieldTextInput({
  name,
  onBlur,
  onChangeText,
  ref,
  ...props
}: TextInputProps & { name?: string }): TextInputProps & { invalid: boolean } {
  const { field, fieldState } = useFieldValue({ name });
  const labelProps = useFieldLabel(props);
  const inputRef = useRef<null | TextInputInstance>(null);
  // React Hook Form focuses the first invalid input after a submit.
  useImperativeHandle(field.ref, () => inputRef.current);
  useImperativeHandle(ref, () => inputRef.current as TextInputInstance);

  const inputs = use(FormFieldContext)?.inputs;
  useLayoutEffect(() => {
    inputs?.add(inputRef);
    return () => {
      inputs?.delete(inputRef);
    };
  }, [inputs]);

  return {
    ...labelProps,
    ...props,
    invalid: fieldState.invalid,
    onBlur: (event) => {
      field.onBlur();
      onBlur?.(event);
    },
    onChangeText: (text) => {
      field.onChange(text);
      onChangeText?.(text);
    },
    ref: inputRef,
    value: field.value ?? '',
  };
}

/** The form value behind a control and its state, under its own name or its field's. */
export function useFieldValue({
  defaultValue,
  name: nameProp,
}: {
  defaultValue?: unknown;
  name?: string;
}) {
  const { control } = useFormMethods();
  const field = use(FormFieldContext);
  const name = nameProp ?? field?.name;

  if (!name) {
    throw new Error('A form control requires a name prop or a parent <Form.Field name="...">.');
  }

  return useController({ control, defaultValue, name });
}

export function useFormMethods() {
  const methods = useFormContext() as null | UseFormReturn;

  if (!methods) {
    throw new Error('Form components must be rendered inside <Form form={form}>.');
  }

  return methods;
}
