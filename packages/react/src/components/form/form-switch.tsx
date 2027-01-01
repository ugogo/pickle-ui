'use client';

import { type BoundProps, useFieldToggle } from './form.context';
import { Switch, type SwitchProps } from './switch';

type FormSwitchProps = BoundProps<SwitchProps, 'checked'>;

function FormSwitch(props: FormSwitchProps) {
  return <Switch {...props} {...useFieldToggle(props)} />;
}

export { FormSwitch };
export type { FormSwitchProps };
