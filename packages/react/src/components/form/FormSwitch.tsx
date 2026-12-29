'use client';

import { type BoundProps, useFieldToggle } from './Form.context';
import { Switch, type SwitchProps } from './Switch';

type FormSwitchProps = BoundProps<SwitchProps, 'checked'>;

function FormSwitch(props: FormSwitchProps) {
  return <Switch {...props} {...useFieldToggle(props)} />;
}

export { FormSwitch };
export type { FormSwitchProps };
