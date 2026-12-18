'use client';

import { Field } from '@base-ui/react/field';
import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { optionCard } from '../styles/optionCard';

const radioCards = tv({
  slots: {
    base: 'grid gap-2',
    // Centered on the card's first line of `text-sm`, with the card's timing. The dot grows from
    // half its size, as native's `Pop` does.
    indicator: [
      'border-input bg-background inline-flex size-4 shrink-0 rounded-full border',
      'mt-0.5 items-center justify-center',
      'transition-[border-color] duration-(--duration-normal) ease-out-strong',
      'dark:not-data-checked:bg-input/32',
      'data-checked:border-primary',
      'after:bg-primary after:size-2 after:rounded-full after:content-[""]',
      'after:transition-[scale,opacity] after:duration-(--duration-normal)',
      'after:ease-out-strong',
      'motion-reduce:transition-none motion-reduce:after:transition-none',
      'data-unchecked:after:scale-50 data-unchecked:after:opacity-0',
    ],
    item: optionCard.item,
  },
});

const styles = radioCards();

type RadioCardsIndicatorProps = React.ComponentProps<typeof RadioPrimitive.Indicator>;

type RadioCardsItemProps = React.ComponentProps<typeof RadioPrimitive.Root>;

// `null` checks no radio; a radio never unchecks, so `onValueChange` never hands it back.
type RadioCardsProps<Value = unknown> = Omit<RadioGroupPrimitive.Props<Value>, 'value'> & {
  value?: null | Value;
};

function RadioCardsIndicator({
  className,
  keepMounted = true,
  ...props
}: RadioCardsIndicatorProps) {
  return (
    <RadioPrimitive.Indicator
      className={cn(styles.indicator(), className)}
      data-slot="radio-card-indicator"
      // Mounted while unchecked, so the empty circle shows.
      keepMounted={keepMounted}
      {...props}
    />
  );
}

// Base UI gives every radio in a field the field's id. Each item is a field of its own, so it keeps
// its own, as `RadioGroup.Item` does.
function RadioCardsItem(props: RadioCardsItemProps) {
  return <Field.Root render={<RadioCardsItemControl {...props} />} />;
}

// Unlike other items, 400 rather than `font-medium`: the card holds running text as well as a name.
function RadioCardsItemControl({ className, ...props }: RadioCardsItemProps) {
  return (
    <RadioPrimitive.Root
      className={cn(styles.item(), className)}
      data-slot="radio-card"
      {...props}
    />
  );
}

function RadioCardsRoot<Value>({ className, onValueChange, ...props }: RadioCardsProps<Value>) {
  return (
    <RadioGroupPrimitive<null | Value>
      className={cn(styles.base(), className)}
      data-slot="radio-cards"
      onValueChange={(value, eventDetails) => {
        if (value !== null) onValueChange?.(value, eventDetails);
      }}
      // Base UI names the group after the fieldset's legend, which would win over `aria-label`.
      {...(props['aria-label'] && { 'aria-labelledby': undefined })}
      {...props}
    />
  );
}

/**
 * Picks one option among a few, each drawn as a card the user taps. Lay the cards out with
 * `className` (`grid-cols-2`); `RadioCards.Indicator` adds a radio circle where it is placed.
 */
const RadioCards = Object.assign(RadioCardsRoot, {
  Indicator: RadioCardsIndicator,
  Item: RadioCardsItem,
});

export { RadioCards };
export type { RadioCardsIndicatorProps, RadioCardsItemProps, RadioCardsProps };
