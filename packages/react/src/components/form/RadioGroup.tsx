'use client';

import { Field } from '@base-ui/react/field';
import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { InsideFieldContext } from '../helpers/field';
import { field } from '../styles/field';

const radioGroup = tv({
  slots: {
    base: 'grid gap-2',
    indicator: [
      'bg-primary rounded-full transition-[scale,opacity] duration-100 ease-out',
      'group-data-[size=md]/radio:size-2',
      'group-data-[size=sm]/radio:size-1.5',
      'motion-reduce:transition-none',
      'data-ending-style:scale-0 data-ending-style:opacity-0',
      'data-starting-style:scale-0 data-starting-style:opacity-0',
    ],
    item: [
      field.control,
      'peer group/radio border-input bg-background',
      'cursor-pointer justify-center rounded-full border',
      'transition-[border-color,box-shadow]',
      'aria-invalid:border-destructive aria-invalid:ring-destructive/20',
      'aria-invalid:ring-[3px]',
      'dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
      'data-checked:border-primary',
    ],
  },
  variants: {
    size: {
      md: { item: 'size-4' },
      sm: { item: 'size-3.5' },
    },
  },
});

const styles = radioGroup();

type RadioGroupItemProps = React.ComponentProps<typeof RadioPrimitive.Root> & {
  label?: React.ReactNode;
  size?: 'md' | 'sm';
};

type RadioGroupProps = React.ComponentProps<typeof RadioGroupPrimitive>;

function RadioGroupItem({ label, ...props }: RadioGroupItemProps) {
  const insideField = React.useContext(InsideFieldContext);
  const labelId = React.useId();

  const item = label ? (
    <label className={field.toggleLabel} data-slot="radio-label" id={labelId}>
      {/* Inside a field, Base UI would name the radio after the field's label. */}
      <RadioGroupItemControl aria-labelledby={labelId} {...props} />
      <span>{label}</span>
    </label>
  ) : (
    <RadioGroupItemControl {...props} />
  );

  // In a field, the radios would share the field's id: each one is a field item, as in coss.
  return insideField ? (
    <Field.Item render={({ children }) => <>{children}</>}>{item}</Field.Item>
  ) : (
    item
  );
}

function RadioGroupItemControl({
  className,
  size = 'md',
  ...props
}: Omit<RadioGroupItemProps, 'label'>) {
  return (
    <RadioPrimitive.Root
      className={cn(styles.item({ size }), className)}
      data-size={size}
      data-slot="radio"
      {...props}
    >
      <RadioPrimitive.Indicator className={styles.indicator()} data-slot="radio-indicator" />
    </RadioPrimitive.Root>
  );
}

function RadioGroupRoot({ className, ...props }: RadioGroupProps) {
  return (
    <RadioGroupPrimitive
      className={cn(styles.base(), className)}
      data-slot="radio-group"
      {...props}
    />
  );
}

const RadioGroup = Object.assign(RadioGroupRoot, {
  Item: RadioGroupItem,
});

export { RadioGroup };
export type { RadioGroupItemProps, RadioGroupProps };
