import { optionCardStyles } from '@pickle-ui/core/styles/option-card';

import { tv } from '../../lib/tv';

/**
 * Shared look for the cards of `RadioCards` and `CheckboxCards`, like the web's `optionCard`.
 * `invalid` stands in for `aria-invalid`.
 */
export const optionCard = tv({
  // The border hides the checked one, so it doubles.
  compoundVariants: [
    { checked: true, className: { itemChecked: 'border-destructive border-2' }, invalid: true },
  ],
  extend: optionCardStyles,
  slots: {
    /** Over the card. Native can't ease a color, so it fades in, in the web's 150ms. */
    itemChecked: 'absolute -inset-px rounded-lg border',
    /**
     * Holds an element child on the card's first line of `text-sm`, as the web's `[&>svg]:my-0.5`
     * and the indicators' margins do. Taller content is untouched.
     */
    itemChild: 'min-h-5 shrink justify-center',
    itemLabel: 'flex-1 font-sans',
  },
  variants: {
    checked: {
      // The tint comes from `itemChecked` alone, so dark mode matches the web's `bg-accent`.
      true: { item: 'dark:bg-transparent' },
    },
    invalid: {
      true: { item: 'border-destructive' },
    },
  },
});

/** Stretches a card under 44pt, such as one line of text in `p-3`, to a 44pt touch target. */
export const optionCardHitSlop = { bottom: 2, top: 2 };
