import * as React from 'react';
import {
  get,
  useController,
  useFormContext,
  type UseFormReturn,
  useFormState,
} from 'react-hook-form';

type FieldControlOptions = {
  /** The control's own id, which wins over the field's: the field's label follows it. */
  id?: string;
  /** The form value whose errors mark the control invalid. Defaults to the field's. */
  name?: string;
  /** A control that stands in a field of its own and leaves the field's label to another. */
  ownField?: boolean;
};

/** What a `Form.Field` publishes for the control inside it. */
type FormFieldContextValue = {
  /** The id the field's label points to. A group field has none: its rows keep their own. */
  controlId?: string;
  /** A disabled field disables the fields nested in it. */
  disabled?: boolean;
  name?: string;
  /** Points the field's label to the control's own id. */
  setOwnControlId?: (id: string | undefined) => void;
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

/**
 * The `id` and `aria-invalid` of the element a field's label points to. React
 * Hook Form tracks field state but attaches neither to a custom control.
 */
function useFieldControl({ id, name: nameProp, ownField = false }: FieldControlOptions = {}) {
  const field = React.useContext(FormFieldContext);
  const { control } = useFormMethods();
  const name = nameProp ?? field?.name;
  const setOwnControlId = ownField ? undefined : field?.setOwnControlId;

  const { errors } = useFormState({
    control,
    disabled: !name,
    name,
  });

  React.useLayoutEffect(() => {
    if (!id || !setOwnControlId) {
      return undefined;
    }

    setOwnControlId(id);

    return () => setOwnControlId(undefined);
  }, [id, setOwnControlId]);

  return {
    // Left out rather than `undefined`, which would erase the field's own `aria-invalid`.
    ...(name && get(errors, name) ? { 'aria-invalid': true as const } : {}),
    id: id ?? (ownField ? undefined : field?.controlId),
  };
}

/** Registers an uncontrolled control, such as a native input, under the field's name. */
function useFieldRegistration(nameProp?: string) {
  const name = useRequiredFieldName(nameProp);

  return useFormMethods().register(name);
}

/**
 * The form value behind a controlled control, under the field's name. Its `disabled` merges the
 * control's own with the form's. The control's isn't passed to React Hook Form, which would leave
 * the value out on submit.
 */
function useFieldValue({
  defaultValue,
  disabled,
  name: nameProp,
}: {
  defaultValue?: unknown;
  disabled?: boolean;
  name?: string;
}) {
  const { control } = useFormMethods();
  const name = useRequiredFieldName(nameProp);

  const { field } = useController({
    control,
    defaultValue,
    name,
  });

  // A new object only when the control's `disabled` changes it, so the context keeps its identity.
  return disabled && !field.disabled ? { ...field, disabled } : field;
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
  useFieldValue,
  useFormMethods,
};
export type { FormFieldContextValue, WithoutAriaInvalid };
