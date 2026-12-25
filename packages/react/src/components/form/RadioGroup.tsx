'use client';

import { Field } from '@base-ui/react/field';
import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cnState } from '../../lib/utils';
import { field } from '../styles/field';

const radioGroup = tv({
  slots: {
    base: 'grid gap-2',
    indicator: [
      'bg-primary rounded-full',
      'transition-[scale,opacity] duration-(--duration-short) ease-out-strong',
      'group-data-[size=md]/radio:size-2',
      'group-data-[size=sm]/radio:size-1.5',
      'motion-reduce:transition-none',
      'data-ending-style:scale-50 data-ending-style:opacity-0',
      'data-starting-style:scale-50 data-starting-style:opacity-0',
    ],
    item: [
      field.control,
      'group/radio border-input bg-background',
      'dark:not-data-checked:bg-input/32',
      'cursor-pointer justify-center rounded-full border',
      'transition-[border-color]',
      'aria-invalid:border-destructive dark:aria-invalid:border-destructive/50',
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

// `null` checks no radio; a radio never unchecks, so `onValueChange` never hands it back.
type RadioGroupProps<Value = unknown> = Omit<RadioGroupPrimitive.Props<Value>, 'value'> & {
  value?: null | Value;
};

// Base UI gives every radio in a field the field's id. Each item is a field of its own, so it keeps
// its own. `Field.Item` does the same, but throws when the group stands outside a field.
function RadioGroupItem({ label, ...props }: RadioGroupItemProps) {
  if (!label) {
    return <Field.Root render={<RadioGroupItemControl {...props} />} />;
  }

  return (
    <Field.Root render={<Field.Label className={field.controlLabel} data-slot="radio-label" />}>
      <RadioGroupItemControl {...props} />
      <span>{label}</span>
    </Field.Root>
  );
}

function RadioGroupItemControl({
  className,
  size = 'md',
  ...props
}: Omit<RadioGroupItemProps, 'label'>) {
  return (
    <RadioPrimitive.Root
      className={cnState(styles.item({ size }), className)}
      data-size={size}
      data-slot="radio"
      {...props}
    >
      <RadioPrimitive.Indicator className={styles.indicator()} data-slot="radio-indicator" />
    </RadioPrimitive.Root>
  );
}

function RadioGroupRoot<Value>({ className, onValueChange, ...props }: RadioGroupProps<Value>) {
  return (
    <RadioGroupPrimitive<null | Value>
      className={cnState(styles.base(), className)}
      data-slot="radio-group"
      onValueChange={(value, eventDetails) => {
        if (value !== null) onValueChange?.(value, eventDetails);
      }}
      // Base UI names the group after the fieldset's legend, which would win over `aria-label`.
      {...(props['aria-label'] && { 'aria-labelledby': undefined })}
      {...props}
    />
  );
}

/** Picks one option among a few that stay visible. Use `Select` for a longer list. */
const RadioGroup = Object.assign(RadioGroupRoot, {
  Item: RadioGroupItem,
});

export { RadioGroup };
export type { RadioGroupItemProps, RadioGroupProps };
