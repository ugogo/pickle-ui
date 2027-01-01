'use client';

import * as React from 'react';
import {
  type FieldValues,
  FormProvider,
  type SubmitHandler,
  type UseFormReturn,
} from 'react-hook-form';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';

const formRoot = tv({
  slots: {
    // Unlike coss, fields get their spacing: most forms want it, and `className` replaces it.
    base: 'space-y-4',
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
      className={cn(styles.base(), className)}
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
