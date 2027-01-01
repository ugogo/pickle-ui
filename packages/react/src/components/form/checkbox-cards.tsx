'use client';

import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';
import { Field } from '@base-ui/react/field';
import { checkboxStyles } from '@pickle-ui/core/styles/checkbox';
import { IconCheck, IconMinus } from '@tabler/icons-react';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { optionCard } from '../styles/option-card';
import { CheckboxGroup, type CheckboxGroupProps } from './checkbox-group';

const checkboxCards = tv({
  extend: optionCard,
  slots: {
    // Centered on the card's first line of `text-sm`. It fills as `Checkbox` does, then its check
    // draws from its start.
    indicator: [
      'text-primary-foreground mt-px inline-flex',
      'transition-[background-color,border-color]',
      'duration-(--duration-short) ease-out-strong',
      'motion-reduce:transition-none',
      'data-checked:border-primary data-checked:bg-primary',
      'data-indeterminate:text-foreground',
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
      'in-data-indeterminate:hidden',
    ],
    indicatorMinus: 'hidden size-3 in-data-indeterminate:block',
    // Half of the checked look, for a card without a `CheckboxCards.Indicator`.
    item: [
      'data-indeterminate:border-dashed',
      'not-aria-invalid:data-indeterminate:border-primary',
    ],
  },
});

/** The box of a `Checkbox`. */
const checkbox = checkboxStyles();
const styles = checkboxCards();

type CheckboxCardsIndicatorProps = Omit<
  React.ComponentProps<typeof CheckboxPrimitive.Indicator>,
  'children'
>;

type CheckboxCardsItemProps = React.ComponentProps<typeof CheckboxPrimitive.Root>;

type CheckboxCardsProps = CheckboxGroupProps;

function CheckboxCardsIndicator({
  className,
  keepMounted = true,
  ...props
}: CheckboxCardsIndicatorProps) {
  return (
    <CheckboxPrimitive.Indicator
      className={cn(
        ({ checked, indeterminate }: CheckboxPrimitive.Indicator.State) =>
          cn(checkbox.base({ checked: checked && !indeterminate, size: 'md' }), styles.indicator()),
        className,
      )}
      data-slot="checkbox-cards-indicator"
      // Mounted while unchecked, so the empty box shows.
      keepMounted={keepMounted}
      {...props}
    >
      <IconCheck className={styles.indicatorCheck()} stroke={3} />
      <IconMinus className={styles.indicatorMinus()} stroke={3} />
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
      className={cn(
        ({ checked, disabled, indeterminate, readOnly }: CheckboxPrimitive.Root.State) => {
          const isChecked = checked && !indeterminate;

          return cn(
            styles.item({ checked: isChecked, disabled, readOnly }),
            styles.itemChecked({ checked: isChecked }),
          );
        },
        className,
      )}
      data-slot="checkbox-cards-item"
      {...props}
    />
  );
}

function CheckboxCardsRoot(props: CheckboxCardsProps) {
  return <CheckboxGroup data-slot="checkbox-cards" {...props} />;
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
