import { use } from 'react';

import {
  FormInputGroupContext,
  FormSubmitContext,
  useFieldLabel,
  useFieldRegistration,
} from './Form.context';
import { Input, type InputProps } from './Input';
import { InputGroup } from './InputGroup';

export type FormInputProps = Omit<InputProps, 'defaultValue' | 'invalid' | 'value'> & {
  name?: string;
};

/**
 * An `Input` bound to the field's value. The return key submits the form,
 * like Enter on the web, unless `onSubmitEditing` is set.
 */
export function FormInput({ name, onSubmitEditing, ...props }: FormInputProps) {
  const registration = useFieldRegistration(name, props);
  const labelProps = useFieldLabel(props);
  const isInsideInputGroup = use(FormInputGroupContext);
  const submit = use(FormSubmitContext);

  const InputComponent = isInsideInputGroup ? InputGroup.Input : Input;

  return (
    <InputComponent
      {...labelProps}
      {...props}
      {...registration}
      onSubmitEditing={onSubmitEditing ?? submit}
    />
  );
}
