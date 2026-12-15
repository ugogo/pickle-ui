'use client';

import { Field } from '@base-ui/react/field';
import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { focus } from '../styles/focus';
import { touch } from '../styles/touch';

const radioCards = tv({
  slots: {
    base: 'grid gap-2',
    indicator: [
      'border-input bg-background inline-flex size-4 shrink-0 rounded-full border',
      'items-center justify-center transition-[border-color]',
      'dark:not-data-checked:bg-input/32',
      'data-checked:border-primary',
      'after:bg-primary after:size-2 after:rounded-full after:content-[""]',
      'after:transition-[scale,opacity] after:duration-100 after:ease-out',
      'motion-reduce:after:transition-none',
      'data-unchecked:after:scale-0 data-unchecked:after:opacity-0',
    ],
    item: [
      focus.ring,
      touch.target,
      'relative flex cursor-pointer items-center gap-2 text-start text-sm',
      'border-input bg-background rounded-lg border p-3',
      'transition-[background-color,border-color,box-shadow,scale]',
      'motion-safe:active:scale-[0.96]',
      'hover:bg-accent dark:bg-input/32 dark:hover:bg-input/64',
      'data-checked:border-primary data-checked:bg-accent',
      'data-disabled:cursor-not-allowed data-disabled:opacity-64',
      'data-disabled:hover:bg-background dark:data-disabled:hover:bg-input/32',
      'motion-safe:data-disabled:active:scale-100',
      'data-readonly:cursor-default motion-safe:data-readonly:active:scale-100',
      'aria-invalid:border-destructive aria-invalid:ring-destructive/20',
      'aria-invalid:ring-[3px]',
      'dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40',
      "[&_svg:not([class*='size-'])]:size-4",
      '[&_svg]:pointer-events-none [&_svg]:shrink-0',
    ],
  },
});

const styles = radioCards();

type RadioCardsIndicatorProps = React.ComponentProps<typeof RadioPrimitive.Indicator>;

type RadioCardsItemProps = React.ComponentProps<typeof RadioPrimitive.Root>;

type RadioCardsProps = React.ComponentProps<typeof RadioGroupPrimitive>;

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

function RadioCardsRoot({ className, ...props }: RadioCardsProps) {
  return (
    <RadioGroupPrimitive
      className={cn(styles.base(), className)}
      data-slot="radio-cards"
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
