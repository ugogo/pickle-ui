import { useFieldLabel, useFieldRegistration } from './Form.context';
import { Textarea, type TextareaProps } from './Textarea';

export type FormTextareaProps = Omit<TextareaProps, 'defaultValue' | 'invalid' | 'value'> & {
  name?: string;
};

/** A `Textarea` bound to the field's value. */
export function FormTextarea(props: FormTextareaProps) {
  return <Textarea {...useFormTextarea(props)} />;
}

/** The props of the textarea behind `Form.Textarea` and `Form.InputGroup.Textarea`. */
export function useFormTextarea({ name, ...props }: FormTextareaProps): TextareaProps {
  const registration = useFieldRegistration(name, props);
  const labelProps = useFieldLabel(props);

  return { ...labelProps, ...props, ...registration };
}
