'use client';

import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';
import { IconCheck, IconMinus } from '@tabler/icons-react';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { field } from '../styles/field';

const checkbox = tv({
  slots: {
    base: [
      field.control,
      'group/checkbox border-input bg-background ring-ring relative',
      'cursor-pointer justify-center rounded-[.25rem] border',
      'shadow-xs/5 transition-shadow',
      'aria-invalid:border-destructive/36',
      'aria-invalid:focus-visible:border-destructive/64',
      'aria-invalid:focus-visible:ring-destructive/48',
      'dark:not-data-checked:bg-input/32 dark:aria-invalid:ring-destructive/24',
      'not-dark:bg-clip-padding',
      'inset-shadow-[0_-1px_--theme(--color-black/4%)]',
      'dark:inset-shadow-[0_1px_--theme(--color-white/6%)]',
      '[[data-disabled],[data-checked],[aria-invalid=true]]:shadow-none',
      '[[data-disabled],[data-checked],[aria-invalid=true]]:inset-shadow-transparent',
    ],
    check: [
      'transition-[stroke-dashoffset] delay-50 duration-150 ease-out',
      '[stroke-dasharray:24]',
      'group-data-starting-style/checkbox-indicator:[stroke-dashoffset:25]',
      'group-data-[size=md]/checkbox:size-3',
      'group-data-[size=sm]/checkbox:size-2.5',
      'motion-reduce:transition-none',
      '[[data-indeterminate]_&]:hidden',
    ],
    indicator: [
      'text-primary-foreground absolute -inset-px flex items-center justify-center',
      'group/checkbox-indicator rounded-[.25rem] transition-[opacity,background-color]',
      'duration-100 ease-out',
      'data-indeterminate:text-foreground',
      'not-data-indeterminate:bg-primary',
      'motion-reduce:transition-none',
      'data-ending-style:opacity-0',
      'data-starting-style:opacity-0',
    ],
    minus: [
      'hidden',
      'group-data-[size=md]/checkbox:size-3',
      'group-data-[size=sm]/checkbox:size-2.5',
      '[[data-indeterminate]_&]:block',
    ],
  },
  variants: {
    size: {
      md: { base: 'size-4.5' },
      sm: { base: 'size-3.5' },
    },
  },
});

const styles = checkbox();

type CheckboxProps = React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  label?: React.ReactNode;
  size?: 'md' | 'sm';
};

/** Turns an option on or off, applied when the form is sent. Use `Switch` for an immediate change. */
function Checkbox({ label, ...props }: CheckboxProps) {
  const labelId = React.useId();

  if (!label) {
    return <CheckboxControl {...props} />;
  }

  return (
    <label className={field.controlLabel} data-slot="checkbox-label" id={labelId}>
      {/* Inside a field or a group, Base UI would name the checkbox after their label. */}
      <CheckboxControl aria-labelledby={labelId} {...props} />
      <span>{label}</span>
    </label>
  );
}

function CheckboxControl({ className, size = 'md', ...props }: Omit<CheckboxProps, 'label'>) {
  return (
    <CheckboxPrimitive.Root
      className={cn(styles.base({ size }), className)}
      data-size={size}
      data-slot="checkbox"
      {...props}
    >
      <CheckboxPrimitive.Indicator className={styles.indicator()} data-slot="checkbox-indicator">
        {/* Tabler's check path is 21.2 units long: a 24-unit dash offset by 25 hides it, round cap
            included, and easing the offset to 0 draws it from its start. */}
        <IconCheck className={styles.check()} />
        <IconMinus className={styles.minus()} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
export type { CheckboxProps };
