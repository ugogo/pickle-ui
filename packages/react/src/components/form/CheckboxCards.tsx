'use client';

import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';
import { CheckboxGroup as CheckboxGroupPrimitive } from '@base-ui/react/checkbox-group';
import { Field } from '@base-ui/react/field';
import { IconCheck } from '@tabler/icons-react';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { choice } from '../styles/choice';

const checkboxCards = tv({
  slots: {
    base: 'grid gap-2',
    // The box of a `Checkbox`, without its shadows.
    indicator: [
      'border-input bg-background inline-flex size-4.5 shrink-0 rounded-[.25rem] border',
      'text-primary-foreground items-center justify-center',
      'transition-[background-color,border-color] duration-100 ease-out',
      'motion-reduce:transition-none',
      'dark:not-data-checked:bg-input/32',
      'data-checked:border-primary data-checked:bg-primary',
    ],
    indicatorCheck: [
      'size-3 transition-opacity duration-100 ease-out',
      'motion-reduce:transition-none',
      'in-data-unchecked:opacity-0',
    ],
    item: choice.item,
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
