'use client';

import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';
import { checkboxStyles } from '@pickle-ui/core/styles/checkbox';
import { IconCheck, IconMinus } from '@tabler/icons-react';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { field } from '../styles/field';

const checkbox = tv({
  extend: checkboxStyles,
  slots: {
    base: [
      field.control,
      'cursor-pointer transition-shadow',
      'aria-invalid:border-destructive',
      'not-dark:bg-clip-padding',
      'inset-shadow-[0_-1px_--theme(--color-black/4%)]',
      'dark:inset-shadow-[0_1px_--theme(--color-white/6%)]',
      'aria-invalid:shadow-none',
      '[[data-disabled],[data-checked],[aria-invalid=true]]:inset-shadow-transparent',
    ],
    check: [
      'transition-[stroke-dashoffset] delay-50 duration-(--duration-normal)',
      'ease-out-strong',
      '[stroke-dasharray:24]',
      'group-data-starting-style/checkbox-indicator:[stroke-dashoffset:25]',
      'motion-reduce:transition-none',
      '[[data-indeterminate]_&]:hidden',
    ],
    indicator: [
      'group/checkbox-indicator text-primary-foreground',
      'transition-[opacity,background-color]',
      'duration-(--duration-short) ease-out-strong',
      'data-indeterminate:text-foreground',
      // Leaves the error's border uncovered.
      '[[aria-invalid=true]>&]:inset-0',
      'motion-reduce:transition-none',
      'data-ending-style:opacity-0',
      'data-starting-style:opacity-0',
    ],
    minus: ['hidden', '[[data-indeterminate]_&]:block'],
  },
  variants: {
    size: {
      md: { check: 'size-3', minus: 'size-3' },
      sm: { check: 'size-2.5', minus: 'size-2.5' },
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
      className={cn(
        ({ checked, disabled, indeterminate }: CheckboxPrimitive.Root.State) =>
          styles.base({ checked: checked && !indeterminate, disabled, size }),
        className,
      )}
      data-size={size}
      data-slot="checkbox"
      {...props}
    >
      <CheckboxPrimitive.Indicator
        className={({ indeterminate }) => styles.indicator({ indeterminate })}
        data-slot="checkbox-indicator"
      >
        {/* Tabler's check path is 21.2 units long: a 24-unit dash offset by 25 hides it, round cap
            included, and easing the offset to 0 draws it from its start. */}
        <IconCheck className={styles.check({ size })} />
        <IconMinus className={styles.minus({ size })} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
export type { CheckboxProps };
