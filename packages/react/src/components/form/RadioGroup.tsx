'use client';

import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';
import * as React from 'react';

import { cn, type SlotClassNames } from '../../lib/utils';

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
    <RadioGroupItemLabel className={classNames?.label} disabled={disabled} id={generatedLabelId}>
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
      className={cn(
        'peer group/radio border-input bg-background outline-none inline-flex shrink-0',
        'cursor-pointer items-center justify-center rounded-full border',
        'transition-[border-color,box-shadow]',
        'aria-invalid:border-destructive aria-invalid:ring-destructive/20',
        'aria-invalid:ring-[3px]',
        'dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
        'data-checked:border-primary',
        'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1',
        'focus-visible:ring-offset-background',
        'data-disabled:cursor-not-allowed data-disabled:opacity-64',
        'data-[size=md]:size-4',
        'data-[size=sm]:size-3.5',
        className,
      )}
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

function RadioGroupItemLabel({
  className,
  disabled,
  ...props
}: React.ComponentProps<'label'> & { disabled?: boolean }) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-center gap-2 text-sm leading-none font-medium',
        // Fades the text, not the label: the radio inside already fades itself.
        disabled && 'text-foreground/64 cursor-not-allowed',
        'has-[>[data-slot=radio][data-disabled]]:text-foreground/64',
        'has-[>[data-slot=radio][data-disabled]]:cursor-not-allowed',
        className,
      )}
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
