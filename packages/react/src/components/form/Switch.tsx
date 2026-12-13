import { Switch as SwitchPrimitive } from '@base-ui/react/switch';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { field } from '../styles/field';

const toggle = tv({
  slots: {
    base: [
      field.control,
      'h-[calc(var(--thumb-size)+4px)] w-[calc(var(--thumb-size)*2)] rounded-full p-0.5',
      'transition-[background-color,box-shadow] duration-200',
      '[--thumb-size:--spacing(4)]',
      'data-checked:bg-primary',
      'data-unchecked:bg-input',
    ],
    thumb: [
      'bg-background pointer-events-none block aspect-square h-full origin-left',
      'rounded-(--thumb-size) shadow-sm/5 ring-0 will-change-transform',
      '[transition:translate_.15s,border-radius_.15s,scale_.1s_.1s,transform-origin_.15s]',
      'in-[label:active]:rounded-[var(--thumb-size)/calc(var(--thumb-size)*1.1)]',
      'in-[label:active]:not-data-disabled:scale-x-110',
      'data-checked:origin-[var(--thumb-size)_50%]',
      'data-checked:translate-x-[calc(var(--thumb-size)-4px)]',
    ],
  },
});

const styles = toggle();

type SwitchLabelContent = Exclude<React.ReactNode, boolean | null | undefined>;
type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root> & {
  label: SwitchLabelContent;
};

function Switch({ className, label, ...props }: SwitchProps) {
  return (
    <label className={field.toggleLabel} data-slot="switch-label">
      <SwitchPrimitive.Root className={cn(styles.base(), className)} data-slot="switch" {...props}>
        <SwitchPrimitive.Thumb className={styles.thumb()} data-slot="switch-thumb" />
      </SwitchPrimitive.Root>
      <span>{label}</span>
    </label>
  );
}

export { Switch };
export type { SwitchProps };
