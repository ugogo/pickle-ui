import { type FormInputProps, useFormInput } from './FormInput';
import { type FormTextareaProps, useFormTextarea } from './FormTextarea';
import { InputGroup } from './InputGroup';

export type FormInputGroupProps = React.ComponentProps<typeof InputGroup>;

/** An `InputGroup.Input` bound like `Form.Input`: the group is framed as invalid with it. */
function FormInputGroupInput(props: Omit<FormInputProps, 'unstyled'>) {
  return <InputGroup.Input {...useFormInput(props)} />;
}

function FormInputGroupRoot(props: FormInputGroupProps) {
  return <InputGroup {...props} />;
}

/** An `InputGroup.Textarea` bound like `Form.Textarea`. */
function FormInputGroupTextarea(props: Omit<FormTextareaProps, 'unstyled'>) {
  return <InputGroup.Textarea {...useFormTextarea(props)} />;
}

const FormInputGroup = Object.assign(FormInputGroupRoot, {
  Addon: InputGroup.Addon,
  Button: InputGroup.Button,
  Icon: InputGroup.Icon,
  Input: FormInputGroupInput,
  Text: InputGroup.Text,
  Textarea: FormInputGroupTextarea,
});

export { FormInputGroup };
