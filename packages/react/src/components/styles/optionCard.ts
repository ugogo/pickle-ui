import { optionCardStyles } from '@pickle-ui/core/styles/option-card';

import { tv } from '../../lib/tv';

/** What the web adds to the cards of `RadioCards` and `CheckboxCards`; not part of the public API. */
const optionCard = tv({
  compoundVariants: [
    {
      className: {
        item: [
          'cursor-pointer',
          'hover:bg-accent dark:hover:bg-input/64',
          // Less than a button's 0.96: a card is wider, so the same scale moves its edges further.
          'motion-safe:active:scale-[0.98]',
        ],
      },
      disabled: false,
      readOnly: false,
    },
  ],
  extend: optionCardStyles,
  slots: {
    /** The card, which is the radio or the checkbox itself. */
    item: [
      optionCardStyles().itemLabel(),
      // As `touch.target`, without its hit area: one line of text already makes a 46px card.
      'touch-manipulation select-none',
      // Content starts at the top: the indicators and direct icons center on the first line.
      // Unlike other items, 400 rather than `font-medium`: the card holds running text as well as a name.
      'relative text-start',
      'transition-[background-color,border-color,scale]',
      'duration-(--duration-normal) ease-out-strong motion-reduce:transition-none',
      'aria-invalid:border-destructive',
      // The border hides the checked one, so it doubles, as an inset ring that moves nothing.
      'aria-invalid:data-checked:inset-ring aria-invalid:inset-ring-destructive',
      "[&_svg:not([class*='size-'])]:size-4",
      '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&>svg]:my-0.5',
    ],
  },
  variants: {
    disabled: {
      true: { item: 'cursor-not-allowed' },
    },
  },
});

export { optionCard };
