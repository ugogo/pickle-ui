import { useFieldTextInput } from './Form.context';
import { Textarea, type TextareaProps } from './Textarea';

export type FormTextareaProps = Omit<TextareaProps, 'defaultValue' | 'invalid' | 'value'> & {
  name?: string;
};

/** A `Textarea` bound to the field's value. */
export function FormTextarea(props: FormTextareaProps) {
  return <Textarea {...useFieldTextInput('Form.Textarea', props)} />;
}
