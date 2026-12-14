import { use } from 'react';

import { FormSubmitContext, useFieldLabel, useFieldRegistration } from './Form.context';
import { Input, type InputProps } from './Input';

export type FormInputProps = Omit<InputProps, 'defaultValue' | 'invalid' | 'value'> & {
  name?: string;
};

/**
 * An `Input` bound to the field's value. The return key submits the form,
 * like Enter on the web, unless `onSubmitEditing` is set.
 */
export function FormInput(props: FormInputProps) {
  return <Input {...useFormInput(props)} />;
}

/** The props of the input behind `Form.Input` and `Form.InputGroup.Input`. */
export function useFormInput({ name, ...props }: FormInputProps): InputProps {
  const registration = useFieldRegistration(name, props);
  const labelProps = useFieldLabel(props);
  const submit = use(FormSubmitContext);

  return {
    ...labelProps,
    ...props,
    ...registration,
    onSubmitEditing: props.onSubmitEditing ?? submit,
  };
}
