import * as React from 'react';

import { FormInput, type FormInputProps } from './FormInput';
import { FormTextarea, type FormTextareaProps } from './FormTextarea';
import { InputGroup } from './InputGroup';

type FormInputGroupProps = React.ComponentProps<typeof InputGroup>;

function FormInputGroupInput(props: FormInputProps) {
  return <FormInput unstyled {...props} />;
}

function FormInputGroupRoot(props: FormInputGroupProps) {
  return <InputGroup {...props} />;
}

function FormInputGroupTextarea(props: FormTextareaProps) {
  return <FormTextarea unstyled {...props} />;
}

/** With several inputs, put it in a `Form.Fieldset`: a `Form.Field` holds one control. */
const FormInputGroup = Object.assign(FormInputGroupRoot, {
  Addon: InputGroup.Addon,
  Button: InputGroup.Button,
  Icon: InputGroup.Icon,
  Input: FormInputGroupInput,
  Text: InputGroup.Text,
  Textarea: FormInputGroupTextarea,
});

export { FormInputGroup };
export type { FormInputGroupProps };
