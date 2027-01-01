'use client';

import { Field } from '@base-ui/react/field';
import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { radioGroupStyles } from '@pickle-ui/core/styles/radio-group';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { optionCard } from '../styles/option-card';
import { RadioGroup, type RadioGroupProps } from './radio-group';

const radioCards = tv({
  extend: optionCard,
  slots: {
    // Centered on the card's first line of `text-sm`, with the card's timing.
    indicator: [
      'mt-0.5 inline-flex',
      'transition-[border-color] duration-(--duration-normal) ease-out-strong',
      'motion-reduce:transition-none',
    ],
    // Grows from half its size, as native's `Pop` does.
    indicatorDot: [
      'transition-[scale,opacity] duration-(--duration-normal) ease-out-strong',
      'motion-reduce:transition-none',
      'in-data-unchecked:scale-50 in-data-unchecked:opacity-0',
    ],
  },
});

/** The circle and dot of a `RadioGroup.Item`. */
const radio = radioGroupStyles();
const styles = radioCards();

type RadioCardsIndicatorProps = Omit<
  React.ComponentProps<typeof RadioPrimitive.Indicator>,
  'children'
>;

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
      data-slot="radio-cards-indicator"
      // Mounted while unchecked, so the empty circle shows.
      keepMounted={keepMounted}
      {...props}
    >
      <span className={cn(radio.indicator({ size: 'md' }), styles.indicatorDot())} />
    </RadioPrimitive.Indicator>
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
      className={cn(
        ({ checked, disabled, readOnly }: RadioPrimitive.Root.State) =>
          cn(styles.item({ checked, disabled, readOnly }), styles.itemChecked({ checked })),
        className,
      )}
      data-slot="radio-cards-item"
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
