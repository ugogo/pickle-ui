import { useFieldLabel, useFieldRegistration } from './Form.context';
import { Textarea, type TextareaProps } from './Textarea';

export type FormTextareaProps = Omit<TextareaProps, 'defaultValue' | 'invalid' | 'value'> & {
  name?: string;
};

export function FormTextarea({ name, ...props }: FormTextareaProps) {
  const registration = useFieldRegistration(name, props);
  const labelProps = useFieldLabel(props);

  return <Textarea {...labelProps} {...props} {...registration} />;
}
