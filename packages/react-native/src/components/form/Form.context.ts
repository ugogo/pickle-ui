import { createContext, type ReactNode, use, useId } from 'react';
import { useController, useFormContext, type UseFormReturn } from 'react-hook-form';
import { type BlurEvent, type TextInput, type TextInputInstance } from 'react-native';

import { composeRefs } from '../../lib/compose-refs';

export type FormFieldContextValue = {
  /** Disables the field's controls and fades its label. */
  disabled: boolean;
  /**
   * The field's text inputs, in order: its label focuses the first one. An input
   * that detaches leaves `null`, so a re-render keeps its place.
   */
  inputs: Map<string, null | TextInputInstance>;
  /** The field shows its own `error`, which React Hook Form doesn't know about. */
  invalid: boolean;
  /** Names the field's control by its label. A field without a label has none. */
  labelProps?: { accessibilityLabel?: string; 'aria-labelledby': string };
  name?: string;
};

type TextInputProps = React.ComponentProps<typeof TextInput>;

export const FormFieldContext = createContext<FormFieldContextValue | null>(null);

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

  return field?.labelProps;
}

/**
 * Binds a text input to its form value, under the field's name. Unlike the
 * web's, it is controlled, and the input's own handlers and ref still run.
 */
export function useFieldRegistration(
  name: string | undefined,
  {
    onBlur,
    onChangeText,
    ref,
    ...props
  }: Pick<TextInputProps, 'onBlur' | 'onChangeText' | 'ref'> & { disabled?: boolean },
) {
  const { disabled, field, invalid } = useFieldValue({ disabled: props.disabled, name });
  const inputs = use(FormFieldContext)?.inputs;
  const id = useId();

  return {
    disabled,
    invalid,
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

/** Binds a control picked from options to its form value: the props of its root. */
export function useFieldSelection<Value, Props extends object>({
  name,
  onValueChange,
  ...props
}: Props & {
  accessibilityLabel?: string;
  defaultValue?: Value;
  disabled?: boolean;
  name?: string;
  onValueChange?: (value: Value) => void;
}) {
  const { disabled, field, invalid } = useFieldValue({
    defaultValue: props.defaultValue,
    disabled: props.disabled,
    name,
  });

  const labelProps = useFieldLabel(props);

  return {
    ...labelProps,
    ...props,
    disabled,
    invalid,
    onValueChange: (value: Value) => {
      field.onChange(value);
      field.onBlur();
      onValueChange?.(value);
    },
    // `undefined` would hand the control its own state back, with the last choice in it.
    value: field.value ?? null,
  };
}

/** The form value behind a control and its state, under its own name or its field's. */
export function useFieldValue(props: {
  defaultValue?: unknown;
  disabled?: boolean;
  name?: string;
}) {
  const { control } = useFormMethods();
  const field = use(FormFieldContext);
  const name = props.name ?? field?.name;

  if (!name) {
    throw new Error('A form control requires a name prop or a parent <Form.Field name="...">.');
  }

  const controller = useController({ control, defaultValue: props.defaultValue, name });

  return {
    disabled: props.disabled || field?.disabled || controller.field.disabled,
    field: controller.field,
    invalid: controller.fieldState.invalid || Boolean(field?.invalid),
  };
}

export function useFormMethods() {
  const methods = useFormContext() as null | UseFormReturn;

  if (!methods) {
    throw new Error('Form components must be rendered inside <Form form={form}>.');
  }

  return methods;
}
