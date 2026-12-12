import {
  createContext,
  type ReactNode,
  type Ref,
  type RefObject,
  use,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
} from 'react';
import { useController, useFormContext, type UseFormReturn, useFormState } from 'react-hook-form';
import { type TextInput } from 'react-native';

export type FormFieldContextValue = {
  /** The field's label, used as its control's accessibility label when it is text. */
  label?: ReactNode;
  /** The `nativeID` of the field's label, for `aria-labelledby`. */
  labelId?: string;
  name?: string;
  /** Adds a control the label can focus. The first one in the field gets the press. */
  registerControl: (control: RefObject<FocusTarget | null>) => () => void;
};

type FieldNameOptions = {
  /** Names the binding in the error thrown when no name is found, as in `Form.Input`. */
  componentName: string;
  name?: string;
};

type FieldTextInputProps = {
  accessibilityLabel?: string;
  'aria-label'?: string;
  name?: string;
  onBlur?: React.ComponentProps<typeof TextInput>['onBlur'];
  onChangeText?: (text: string) => void;
  ref?: Ref<TextInputInstance>;
};

type FocusTarget = { focus: () => void };

type TextInputInstance = React.ComponentRef<typeof TextInput>;

export const FormFieldContext = createContext<FormFieldContextValue | null>(null);

/** True inside `Form.InputGroup`, where `Form.Input` renders `InputGroup.Input`. */
export const FormInputGroupContext = createContext(false);

/** Submits the form, like pressing a submit button or Enter on the web. */
export const FormSubmitContext = createContext<() => void>(() => {});

/**
 * React Hook Form tracks field state but has no DOM to label: this names a
 * control by its field's label and marks it `invalid` while `name`, or the
 * field's own, has an error.
 */
export function useFieldControl({ name: nameProp }: { name?: string } = {}) {
  const field = use(FormFieldContext);
  const { control, getFieldState } = useFormMethods();
  const name = nameProp ?? field?.name;

  const formState = useFormState({
    control,
    disabled: !name,
    exact: true,
    name,
  });

  return {
    accessibilityLabel: typeof field?.label === 'string' ? field.label : undefined,
    'aria-labelledby': field?.labelId,
    invalid: name ? getFieldState(name, formState).invalid : false,
  };
}

/**
 * Binds a text input to its form value: the props left over, the field's
 * name and state, and a `ref` both React Hook Form and the field's label
 * focus.
 */
export function useFieldTextInput<Props extends FieldTextInputProps>(
  componentName: string,
  { name, onBlur, onChangeText, ref, ...props }: Props,
) {
  const field = useFieldValue({ componentName, name });
  const controlProps = useFieldControl({ name: field.name });
  const registerControl = use(FormFieldContext)?.registerControl;
  const inputRef = useRef<null | TextInputInstance>(null);
  useImperativeHandle(ref, () => inputRef.current as TextInputInstance);
  useLayoutEffect(() => registerControl?.(inputRef), [registerControl]);

  // An input with a label of its own is not also named by the field's.
  const ownLabel = props.accessibilityLabel ?? props['aria-label'];

  return {
    ...controlProps,
    ...(ownLabel && { 'aria-labelledby': undefined }),
    ...props,
    onBlur: (event: Parameters<NonNullable<FieldTextInputProps['onBlur']>>[0]) => {
      field.onBlur();
      onBlur?.(event);
    },
    onChangeText: (text: string) => {
      field.onChange(text);
      onChangeText?.(text);
    },
    ref: (node: null | TextInputInstance) => {
      inputRef.current = node;
      // React Hook Form focuses the first invalid field after a submit.
      field.ref(node);
    },
    value: (field.value ?? '') as string,
  };
}

/** The React Hook Form field of a control that holds its value in props. */
export function useFieldValue({
  defaultValue,
  ...options
}: FieldNameOptions & { defaultValue?: unknown }) {
  const { control } = useFormMethods();
  const name = useRequiredFieldName(options);
  const { field } = useController({ control, defaultValue, name });

  return field;
}

export function useFormMethods() {
  const methods = useFormContext() as null | UseFormReturn;

  if (!methods) {
    throw new Error('Form components must be rendered inside <Form form={form}>.');
  }

  return methods;
}

function useRequiredFieldName({ componentName, name }: FieldNameOptions) {
  const fieldName = name ?? use(FormFieldContext)?.name;

  if (!fieldName) {
    throw new Error(`${componentName} requires a name prop or a parent <Form.Field name="...">.`);
  }

  return fieldName;
}
