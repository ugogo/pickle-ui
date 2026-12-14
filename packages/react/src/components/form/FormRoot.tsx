'use client';

import * as React from 'react';
import {
  type FieldValues,
  FormProvider,
  type SubmitHandler,
  type UseFormReturn,
} from 'react-hook-form';

import { tv } from '../../lib/tv';

const formRoot = tv({
  slots: {
    // Unlike coss, fields get their spacing: most forms want it, and `className` replaces it.
    base: 'space-y-6',
  },
});

const styles = formRoot();

/** `Output` is what the form's resolver returns, when it differs from the typed values. */
type FormProps<FormValues extends FieldValues = FieldValues, Output = FormValues> = Omit<
  React.ComponentProps<'form'>,
  'onSubmit'
> & {
  form: UseFormReturn<FormValues, unknown, Output>;
  onSubmit?: SubmitHandler<Output>;
};

function FormRoot<FormValues extends FieldValues = FieldValues, Output = FormValues>({
  className,
  form,
  onSubmit,
  ...props
}: FormProps<FormValues, Output>) {
  const content = (
    <form
      className={styles.base({ className })}
      data-slot="form"
      noValidate
      onSubmit={onSubmit ? form.handleSubmit(onSubmit) : undefined}
      {...props}
    />
  );

  return <FormProvider {...form}>{content}</FormProvider>;
}

export { FormRoot };
export type { FormProps };
