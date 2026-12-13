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

function RadioGroupItem({
  className,
  classNames,
  disabled,
  id,
  label,
  size,
  ...props
}: RadioGroupItemProps) {
  const generatedLabelId = React.useId();

  if (!label) {
    return (
      <RadioGroupItemControl
        className={className}
        classNames={classNames}
        disabled={disabled}
        id={id}
        size={size}
        {...props}
      />
    );
  }

  return (
    <RadioGroupItemLabel className={classNames?.label} id={generatedLabelId}>
      <RadioGroupItemControl
        aria-labelledby={generatedLabelId}
        className={className}
        classNames={classNames}
        disabled={disabled}
        id={id}
        size={size}
        {...props}
      />
      {label}
    </RadioGroupItemLabel>
  );
}

function RadioGroupItemControl({
  className,
  classNames,
  size = 'md',
  ...props
}: RadioGroupItemProps) {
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

function RadioGroupItemLabel({ className, ...props }: React.ComponentProps<'label'>) {
  return (
    <label
      className={cn(field.label, 'flex cursor-pointer items-center gap-2', className)}
      data-slot="radio-label"
      {...props}
    />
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

const RadioGroupItemWithLabel = Object.assign(RadioGroupItem, {
  Label: RadioGroupItemLabel,
});

const RadioGroup = Object.assign(RadioGroupRoot, {
  Item: RadioGroupItemWithLabel,
});

export { RadioGroup };
export type { RadioGroupItemProps, RadioGroupProps };
