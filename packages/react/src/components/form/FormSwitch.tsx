'use client';

import { useFieldToggle, type WithoutAriaInvalid } from './Form.context';
import { Switch, type SwitchProps } from './Switch';

type FormSwitchProps = WithoutAriaInvalid<SwitchProps>;

function FormSwitch(props: FormSwitchProps) {
  return <Switch {...props} {...useFieldToggle(props)} />;
}

export { FormSwitch };
export type { FormSwitchProps };
