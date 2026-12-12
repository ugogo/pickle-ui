import { createContext, type ReactNode, use, useId } from 'react';
import { useController, useFormContext, type UseFormReturn } from 'react-hook-form';
import { type BlurEvent, type TextInput, type TextInputInstance } from 'react-native';

import { composeRefs } from '../../lib/compose-refs';

export type FormFieldContextValue = {
  /**
   * The field's text inputs, in order: its label focuses the first one. An input
   * that detaches leaves `null`, so a re-render keeps its place.
   */
  inputs: Map<string, null | TextInputInstance>;
  /** The field's label, used as its control's accessibility label when it is text. */
  label?: ReactNode;
  /** The `nativeID` of the field's label, for `aria-labelledby`. */
  labelId?: string;
  name?: string;
};

type TextInputProps = React.ComponentProps<typeof TextInput>;

export const FormFieldContext = createContext<FormFieldContextValue | null>(null);

/** True inside `Form.InputGroup`, where `Form.Input` renders `InputGroup.Input`. */
export const FormInputGroupContext = createContext(false);

/** Submits the form, like pressing a submit button or Enter on the web. */
export const FormSubmitContext = createContext<() => void>(() => {});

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
 * Binds a text input to its form value, under the field's name. Unlike the
 * web's, it is controlled, and the input's own handlers and ref still run.
 */
export function useFieldRegistration(
  name: string | undefined,
  { onBlur, onChangeText, ref }: Pick<TextInputProps, 'onBlur' | 'onChangeText' | 'ref'>,
) {
  const { field, fieldState } = useFieldValue({ name });
  const inputs = use(FormFieldContext)?.inputs;
  const id = useId();

  return {
    invalid: fieldState.invalid,
    onBlur: (event: BlurEvent) => {
      field.onBlur();
      onBlur?.(event);
    },
    onChangeText: (text: string) => {
      field.onChange(text);
      onChangeText?.(text);
    },
    // React Hook Form focuses the first invalid input after a submit.
    ref: composeRefs(ref, field.ref, (input) => {
      inputs?.set(id, input);
    }),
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
