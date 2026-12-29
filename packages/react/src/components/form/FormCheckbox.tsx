'use client';

import { Checkbox, type CheckboxProps } from './Checkbox';
import { type BoundProps, useFieldToggle } from './Form.context';

type FormCheckboxProps = BoundProps<CheckboxProps, 'checked'>;

function FormCheckbox(props: FormCheckboxProps) {
  return <Checkbox {...props} {...useFieldToggle(props)} />;
}

export { FormCheckbox };
export type { FormCheckboxProps };
