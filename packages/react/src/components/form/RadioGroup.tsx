'use client';

import { Field } from '@base-ui/react/field';
import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';
import { radioGroupStyles } from '@pickle-ui/core/styles/radio-group';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { field } from '../styles/field';

const radioGroup = tv({
  extend: radioGroupStyles,
  slots: {
    base: 'group/options grid',
    indicator: [
      'transition-[scale,opacity] duration-(--duration-short) ease-out-strong',
      'motion-reduce:transition-none',
      'data-ending-style:scale-50 data-ending-style:opacity-0',
      'data-starting-style:scale-50 data-starting-style:opacity-0',
    ],
    item: [
      field.control,
      field.innerShadow,
      'transition-[border-color,box-shadow]',
      'aria-invalid:border-destructive aria-invalid:shadow-none',
      '[[data-disabled],[data-checked],[aria-invalid=true]]:inset-shadow-transparent',
    ],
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
    <Field.Root
      render={<Field.Label className={field.controlLabel} data-slot="radio-group-label" />}
    >
      <RadioGroupItemControl labelled {...props} />
      <span>{label}</span>
    </Field.Root>
  );
}

function RadioGroupItemControl({
  className,
  labelled = false,
  size = 'md',
  ...props
}: Omit<RadioGroupItemProps, 'label'> & { labelled?: boolean }) {
  return (
    <RadioPrimitive.Root
      className={cn(
        ({ checked, disabled }: RadioPrimitive.Root.State) =>
          styles.item({ checked, disabled, labelled, size }),
        className,
      )}
      data-size={size}
      data-slot="radio-group-item"
      {...props}
    >
      <RadioPrimitive.Indicator
        className={styles.indicator({ size })}
        data-slot="radio-group-indicator"
      />
    </RadioPrimitive.Root>
  );
}

function RadioGroupRoot<Value>({ className, onValueChange, ...props }: RadioGroupProps<Value>) {
  return (
    <RadioGroupPrimitive<null | Value>
      className={cn(styles.base(), className)}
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
