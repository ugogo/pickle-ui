import { use } from 'react';

import { FormInputGroupContext, FormSubmitContext, useFieldTextInput } from './Form.context';
import { Input, type InputProps } from './Input';
import { InputGroup } from './InputGroup';

export type FormInputProps = Omit<InputProps, 'defaultValue' | 'invalid' | 'value'> & {
  name?: string;
};

/**
 * An `Input` bound to the field's value. The return key submits the form,
 * like Enter on the web, unless `onSubmitEditing` is set.
 */
export function FormInput({ onSubmitEditing, ...props }: FormInputProps) {
  const inputProps = useFieldTextInput('Form.Input', props);
  const isInsideInputGroup = use(FormInputGroupContext);
  const submit = use(FormSubmitContext);
  const InputComponent = isInsideInputGroup ? InputGroup.Input : Input;

  return <InputComponent {...inputProps} onSubmitEditing={onSubmitEditing ?? submit} />;
}
