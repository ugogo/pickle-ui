'use client';

import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';
import { CheckboxGroup as CheckboxGroupPrimitive } from '@base-ui/react/checkbox-group';
import { Field } from '@base-ui/react/field';
import { IconCheck } from '@tabler/icons-react';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { optionCard } from '../styles/optionCard';

const checkboxCards = tv({
  slots: {
    base: 'grid gap-2',
    // The box of a `Checkbox`, centered on the card's first line of `text-sm`. It fills as
    // `Checkbox` does, then its check draws from its start.
    indicator: [
      'border-input bg-background inline-flex size-4.5 shrink-0 rounded-[.25rem] border',
      'text-primary-foreground mt-px items-center justify-center',
      'shadow-xs/5 transition-[background-color,border-color]',
      'duration-(--duration-short) ease-out-strong',
      'motion-reduce:transition-none',
      'dark:not-data-checked:bg-input/32',
      'data-checked:border-primary data-checked:bg-primary data-checked:shadow-none',
    ],
    // Tabler's check path is 21.2 units long: a 24-unit dash offset by 25 hides it. Unchecking
    // hides it once the fill has faded, so it draws again on the next check.
    indicatorCheck: [
      'size-3 [stroke-dasharray:24]',
      'transition-[stroke-dashoffset] delay-50 duration-(--duration-normal)',
      'ease-out-strong',
      'in-data-unchecked:[stroke-dashoffset:25]',
      'in-data-unchecked:delay-100 in-data-unchecked:duration-0',
      'motion-reduce:transition-none',
    ],
    item: optionCard.item,
  },
});

const styles = checkboxCards();

type CheckboxCardsIndicatorProps = React.ComponentProps<typeof CheckboxPrimitive.Indicator>;

type CheckboxCardsItemProps = React.ComponentProps<typeof CheckboxPrimitive.Root>;

type CheckboxCardsProps = React.ComponentProps<typeof CheckboxGroupPrimitive>;

function CheckboxCardsIndicator({
  className,
  keepMounted = true,
  ...props
}: CheckboxCardsIndicatorProps) {
  return (
    <CheckboxPrimitive.Indicator
      className={cn(styles.indicator(), className)}
      data-slot="checkbox-card-indicator"
      // Mounted while unchecked, so the empty box shows.
      keepMounted={keepMounted}
      {...props}
    >
      <IconCheck className={styles.indicatorCheck()} />
    </CheckboxPrimitive.Indicator>
  );
}

// Base UI gives every checkbox in a field the field's id and label. Each item is a field of its
// own, so it keeps its own id and is named by its text, as `RadioCards.Item` is.
function CheckboxCardsItem(props: CheckboxCardsItemProps) {
  return <Field.Root render={<CheckboxCardsItemControl {...props} />} />;
}

function CheckboxCardsItemControl({ className, ...props }: CheckboxCardsItemProps) {
  return (
    <CheckboxPrimitive.Root
      className={cn(styles.item(), className)}
      data-slot="checkbox-card"
      {...props}
    />
  );
}

function CheckboxCardsRoot({ className, ...props }: CheckboxCardsProps) {
  return (
    <CheckboxGroupPrimitive
      className={cn(styles.base(), className)}
      data-slot="checkbox-cards"
      // Base UI names the group after the fieldset's legend, which would win over `aria-label`.
      {...(props['aria-label'] && { 'aria-labelledby': undefined })}
      {...props}
    />
  );
}

/**
 * Picks any number of options among a few, each drawn as a card the user taps. Lay the cards out
 * with `className` (`grid-cols-2`); `CheckboxCards.Indicator` adds a checkbox where it is placed.
 */
const CheckboxCards = Object.assign(CheckboxCardsRoot, {
  Indicator: CheckboxCardsIndicator,
  Item: CheckboxCardsItem,
});

export { CheckboxCards };
export type { CheckboxCardsIndicatorProps, CheckboxCardsItemProps, CheckboxCardsProps };
