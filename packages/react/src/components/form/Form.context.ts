import * as React from 'react';
import { useController, useFormContext, type UseFormReturn, useFormState } from 'react-hook-form';

import { useIsomorphicLayoutEffect } from '../../hooks/use-isomorphic-layout-effect';

type FieldControlOptions = {
  /** `false` leaves the field's id to another control, as inside `Form.InputGroup`. */
  claimsId?: boolean;
  /** Used when the field has no id to give. */
  id?: string;
  /** The form value whose errors mark the control invalid. Defaults to the field's. */
  name?: string;
};

type FieldNameOptions = {
  /** Names the binding in the error thrown when no name is found, as in `Form.Input`. */
  componentName: string;
  name?: string;
};

/** What a `Form.Field` publishes for the control inside it. */
type FormFieldContextValue = {
  /** The id the field's label points to. A group field has none: its rows keep their own. */
  controlId?: string;
  name?: string;
  /**
   * Renders the field's label as a plain element, for a control `htmlFor` can't
   * label. A group field has none: its label is always plain.
   */
  setPlainLabel?: (plain: boolean) => void;
};

type WithoutAriaInvalid<Props> = Omit<Props, 'aria-invalid'> & {
  'aria-invalid'?: never;
};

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
function useFieldControl({ claimsId = true, id, name: nameProp }: FieldControlOptions = {}) {
  const field = React.useContext(FormFieldContext);
  const { control, getFieldState } = useFormMethods();
  const name = nameProp ?? field?.name;

  const formState = useFormState({
    control,
    disabled: !name,
    exact: true,
    name,
  });

  const invalid = name ? getFieldState(name, formState).invalid : false;

  return {
    'aria-invalid': invalid || undefined,
    id: (claimsId ? field?.controlId : undefined) ?? id,
  };
}

/** Registers an uncontrolled control, such as a native input, under the field's name. */
function useFieldRegistration(options: FieldNameOptions) {
  const name = useRequiredFieldName(options);

  return useFormMethods().register(name);
}

/** The form value behind a controlled control, under the field's name. */
function useFieldValue({
  defaultValue,
  ...options
}: FieldNameOptions & { defaultValue?: unknown }) {
  const { control } = useFormMethods();
  const name = useRequiredFieldName(options);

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

/**
 * Renders the field's label as a plain element named through `aria-labelledby`,
 * for a control a native label can't point to (a group) or would click (a
 * select's trigger).
 */
function usePlainFieldLabel() {
  const setPlainLabel = React.useContext(FormFieldContext)?.setPlainLabel;

  useIsomorphicLayoutEffect(() => {
    if (!setPlainLabel) return;

    setPlainLabel(true);

    return () => setPlainLabel(false);
  }, [setPlainLabel]);
}

function useRequiredFieldName({ componentName, name }: FieldNameOptions) {
  const field = React.useContext(FormFieldContext);
  const fieldName = name ?? field?.name;

  if (!fieldName) {
    throw new Error(`${componentName} requires a name prop or a parent <Form.Field name="...">.`);
  }

  return fieldName;
}

export {
  FormFieldContext,
  FormInputGroupContext,
  useFieldControl,
  useFieldRegistration,
  useFieldValue,
  useFormMethods,
  usePlainFieldLabel,
};
export type { FormFieldContextValue, WithoutAriaInvalid };
