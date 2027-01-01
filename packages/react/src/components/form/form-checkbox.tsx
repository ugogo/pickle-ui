'use client';

import { Checkbox, type CheckboxProps } from './checkbox';
import { type BoundProps, useFieldToggle } from './form.context';

type FormCheckboxProps = BoundProps<CheckboxProps, 'checked'>;

function FormCheckbox(props: FormCheckboxProps) {
  return <Checkbox {...props} {...useFieldToggle(props)} />;
}

export { FormCheckbox };
export type { FormCheckboxProps };
