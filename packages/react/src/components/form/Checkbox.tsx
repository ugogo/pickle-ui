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
      'transition-shadow',
      'aria-invalid:border-destructive',
      field.innerShadow,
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
      // Leaves the error's border uncovered, and follows its inner corners.
      '[[aria-invalid=true]>&]:inset-0',
      '[[aria-invalid=true]>&]:rounded-[calc(var(--radius-xs)-1px)]',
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
      <CheckboxControl aria-labelledby={labelId} labelled {...props} />
      <span>{label}</span>
    </label>
  );
}

function CheckboxControl({
  className,
  labelled = false,
  size = 'md',
  ...props
}: Omit<CheckboxProps, 'label'> & { labelled?: boolean }) {
  return (
    <CheckboxPrimitive.Root
      className={cn(
        ({ checked, disabled, indeterminate }: CheckboxPrimitive.Root.State) =>
          styles.base({ checked: checked && !indeterminate, disabled, labelled, size }),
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
        <IconCheck className={styles.check({ size })} stroke={3} />
        <IconMinus className={styles.minus({ size })} stroke={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
export type { CheckboxProps };
