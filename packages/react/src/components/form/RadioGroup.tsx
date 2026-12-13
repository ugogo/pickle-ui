'use client';

import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';
import { cva } from 'class-variance-authority';
import * as React from 'react';

import { cn, type SlotClassNames } from '../../lib/utils';
import { field } from '../styles/field';

const radioVariants = cva(
  [
    field.control,
    'peer group/radio border-input bg-background',
    'cursor-pointer justify-center rounded-full border',
    'transition-[border-color,box-shadow]',
    'aria-invalid:border-destructive aria-invalid:ring-destructive/20',
    'aria-invalid:ring-[3px]',
    'dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
    'data-checked:border-primary',
  ],
  { variants: { size: { md: 'size-4', sm: 'size-3.5' } } },
);

type RadioGroupItemProps = React.ComponentProps<typeof RadioPrimitive.Root> & {
  classNames?: SlotClassNames<'indicator' | 'label'>;
  label?: React.ReactNode;
  size?: 'md' | 'sm';
};

type RadioGroupProps = React.ComponentProps<typeof RadioGroupPrimitive>;

function RadioGroupItem({ label, ...props }: RadioGroupItemProps) {
  const labelId = React.useId();

  if (!label) {
    return <RadioGroupItemControl {...props} />;
  }

  return (
    <label
      className={cn(field.toggleLabel, props.classNames?.label)}
      data-slot="radio-label"
      id={labelId}
    >
      {/* Inside a field, Base UI would name the radio after the field's label. */}
      <RadioGroupItemControl aria-labelledby={labelId} {...props} />
      <span>{label}</span>
    </label>
  );
}

function RadioGroupItemControl({
  className,
  classNames,
  size = 'md',
  ...props
}: Omit<RadioGroupItemProps, 'label'>) {
  return (
    <RadioPrimitive.Root
      className={cn(radioVariants({ size }), className)}
      data-size={size}
      data-slot="radio"
      {...props}
    >
      <RadioPrimitive.Indicator
        className={cn(
          'bg-primary rounded-full transition-[scale,opacity] duration-100 ease-out',
          'group-data-[size=md]/radio:size-2',
          'group-data-[size=sm]/radio:size-1.5',
          'motion-reduce:transition-none',
          'data-ending-style:scale-0 data-ending-style:opacity-0',
          'data-starting-style:scale-0 data-starting-style:opacity-0',
          classNames?.indicator,
        )}
        data-slot="radio-indicator"
      />
    </RadioPrimitive.Root>
  );
}

function RadioGroupRoot({ className, ...props }: RadioGroupProps) {
  return (
    <RadioGroupPrimitive
      className={cn('grid gap-2', className)}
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
