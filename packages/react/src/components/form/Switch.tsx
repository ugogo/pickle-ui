import { Switch as SwitchPrimitive } from '@base-ui/react/switch';
import * as React from 'react';

import { cn, type SlotClassNames } from '../../lib/utils';
import { field } from '../styles/field';

type SwitchLabelContent = Exclude<React.ReactNode, boolean | null | undefined>;
type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root> & {
  classNames?: SlotClassNames<'label' | 'thumb'>;
  label: SwitchLabelContent;
};

function Switch({ className, classNames, label, ...props }: SwitchProps) {
  return (
    <label className={cn(field.toggleLabel, classNames?.label)} data-slot="switch-label">
      <SwitchPrimitive.Root
        className={cn(
          field.control,
          'h-[calc(var(--thumb-size)+4px)] w-[calc(var(--thumb-size)*2)] rounded-full p-0.5',
          'transition-[background-color,box-shadow] duration-200',
          '[--thumb-size:--spacing(4)]',
          'data-checked:bg-primary',
          'data-unchecked:bg-input',
          className,
        )}
        data-slot="switch"
        {...props}
      >
        <SwitchPrimitive.Thumb
          className={cn(
            'bg-background pointer-events-none block aspect-square h-full origin-left',
            'rounded-(--thumb-size) shadow-sm/5 ring-0 will-change-transform',
            '[transition:translate_.15s,border-radius_.15s,scale_.1s_.1s,transform-origin_.15s]',
            'in-[label:active]:rounded-[var(--thumb-size)/calc(var(--thumb-size)*1.1)]',
            'in-[label:active]:not-data-disabled:scale-x-110',
            'data-checked:origin-[var(--thumb-size)_50%]',
            'data-checked:translate-x-[calc(var(--thumb-size)-4px)]',
            classNames?.thumb,
          )}
          data-slot="switch-thumb"
        />
      </SwitchPrimitive.Root>
      <span>{label}</span>
    </label>
  );
}

export { Switch };
export type { SwitchProps };
