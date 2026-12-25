'use client';

import { Checkbox, type CheckboxProps } from './Checkbox';
import { useFieldToggle, type WithoutAriaInvalid } from './Form.context';

type FormCheckboxProps = WithoutAriaInvalid<CheckboxProps>;

function FormCheckbox(props: FormCheckboxProps) {
  return <Checkbox {...props} {...useFieldToggle(props)} />;
}

export { FormCheckbox };
export type { FormCheckboxProps };
