'use client';

import { Field } from '@base-ui/react/field';
import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { optionCardStyles } from '@pickle-ui/core/styles/option-card';
import { radioGroupStyles } from '@pickle-ui/core/styles/radio-group';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { optionCard } from '../styles/optionCard';
import { RadioGroup, type RadioGroupProps } from './RadioGroup';

const radioCards = tv({
  extend: optionCardStyles,
  slots: {
    // Centered on the card's first line of `text-sm`, with the card's timing. The dot grows from
    // half its size, as native's `Pop` does.
    indicator: [
      'mt-0.5 inline-flex shrink-0',
      'transition-[border-color] duration-(--duration-normal) ease-out-strong',
      'after:bg-primary after:size-2 after:rounded-full',
      'after:transition-[scale,opacity] after:duration-(--duration-normal)',
      'after:ease-out-strong',
      'motion-reduce:transition-none motion-reduce:after:transition-none',
      'data-unchecked:after:scale-50 data-unchecked:after:opacity-0',
    ],
    item: optionCard.item,
  },
});

/** The circle of a `RadioGroup.Item`. */
const radio = radioGroupStyles();
const styles = radioCards();

type RadioCardsIndicatorProps = React.ComponentProps<typeof RadioPrimitive.Indicator>;

type RadioCardsItemProps = React.ComponentProps<typeof RadioPrimitive.Root>;

type RadioCardsProps<Value = unknown> = RadioGroupProps<Value>;

function RadioCardsIndicator({
  className,
  keepMounted = true,
  ...props
}: RadioCardsIndicatorProps) {
  return (
    <RadioPrimitive.Indicator
      className={cn(
        ({ checked }: RadioPrimitive.Indicator.State) =>
          cn(radio.item({ checked, size: 'md' }), styles.indicator()),
        className,
      )}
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

function RadioCardsItemControl({ className, ...props }: RadioCardsItemProps) {
  return (
    <RadioPrimitive.Root
      className={cn(styles.item(), className)}
      data-slot="radio-card"
      {...props}
    />
  );
}

function RadioCardsRoot<Value>(props: RadioCardsProps<Value>) {
  return <RadioGroup data-slot="radio-cards" {...props} />;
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
