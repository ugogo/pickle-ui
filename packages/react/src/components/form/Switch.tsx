'use client';

import { Switch as SwitchPrimitive } from '@base-ui/react/switch';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { field } from '../styles/field';

const toggle = tv({
  slots: {
    base: [
      field.control,
      'shrink-0 items-center',
      'h-[calc(var(--thumb-size)+4px)] w-[calc(var(--thumb-size)*2)] rounded-full p-0.5',
      'transition-[background-color] duration-(--duration-normal)',
      '[--thumb-size:--spacing(4)]',
      'data-checked:bg-primary',
      'data-unchecked:bg-control',
      // The border takes a pixel of the padding, so the thumb stays put.
      'aria-invalid:border-destructive aria-invalid:border aria-invalid:p-px',
    ],
    thumb: [
      'bg-background pointer-events-none block aspect-square h-full origin-left',
      'rounded-(--thumb-size) shadow-sm/5 will-change-transform',
      'transition-[translate,border-radius,scale,transform-origin] ease-out-strong',
      // The press stretch waits a beat, so a tap only slides.
      'duration-(--duration-normal) delay-[0ms,0ms,var(--duration-short),0ms]',
      'motion-reduce:transition-none',
      'in-[label:active]:rounded-[var(--thumb-size)/calc(var(--thumb-size)*1.1)]',
      'motion-safe:in-[label:active]:not-data-disabled:scale-x-110',
      'data-checked:origin-[var(--thumb-size)_50%]',
      'data-checked:translate-x-[calc(var(--thumb-size)-4px)]',
      'rtl:origin-right rtl:data-checked:origin-left',
      'rtl:data-checked:-translate-x-[calc(var(--thumb-size)-4px)]',
    ],
  },
});

const styles = toggle();

type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root> & {
  /** Without one, name the switch with `aria-label`, as in a table row. */
  label?: React.ReactNode;
};

/** Turns a setting on or off at once. Use `Checkbox` for an option sent with a form. */
function Switch({ label, ...props }: SwitchProps) {
  const labelId = React.useId();

  if (!label) {
    return <SwitchControl {...props} />;
  }

  return (
    <label className={field.controlLabel} data-slot="switch-label" id={labelId}>
      {/* Inside a field, Base UI would name the switch after the field's label. */}
      <SwitchControl aria-labelledby={labelId} {...props} />
      <span>{label}</span>
    </label>
  );
}

function SwitchControl({ className, ...props }: Omit<SwitchProps, 'label'>) {
  return (
    <SwitchPrimitive.Root className={cn(styles.base(), className)} data-slot="switch" {...props}>
      <SwitchPrimitive.Thumb className={styles.thumb()} data-slot="switch-thumb" />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
export type { SwitchProps };
