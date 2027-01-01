import {
  type FieldValues,
  FormProvider,
  type SubmitHandler,
  type UseFormReturn,
} from 'react-hook-form';
import { View } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';
import { FormSubmitContext } from './form.context';

const formRoot = tv({
  slots: {
    base: 'gap-4',
  },
});

const styles = formRoot();

/** `Output` is what the form's resolver returns, when it differs from the typed values. */
export type FormProps<
  FormValues extends FieldValues = FieldValues,
  Output = FormValues,
> = React.ComponentProps<typeof View> & {
  form: UseFormReturn<FormValues, unknown, Output>;
  onSubmit?: SubmitHandler<Output>;
};

/**
 * React Native has no `<form>`, so the root shares a submit action:
 * `Form.Button` and the return key in `Form.Input` call it, like a submit
 * button and Enter on the web. One runs at a time: the return key is never
 * disabled, as a loading button is.
 */
export function FormRoot<FormValues extends FieldValues = FieldValues, Output = FormValues>({
  className,
  form,
  onSubmit,
  ...props
}: FormProps<FormValues, Output>) {
  // Set before React Hook Form's first await, so the render before the next event shows it.
  const submit = () => {
    if (!onSubmit || form.formState.isSubmitting) return;
    void form.handleSubmit(onSubmit)();
  };

  return (
    <FormProvider {...form}>
      <FormSubmitContext value={submit}>
        <View className={cn(styles.base(), className)} {...props} />
      </FormSubmitContext>
    </FormProvider>
  );
}
