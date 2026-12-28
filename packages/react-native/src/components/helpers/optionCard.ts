import { tv } from '../../lib/tv';

/**
 * Shared look for the cards of `RadioCards` and `CheckboxCards`, like the web's `optionCard`.
 * `checked` and `invalid` stand in for `data-checked` and `aria-invalid`, and `active:` for
 * `hover:`.
 */
export const optionCard = tv({
  slots: {
    item: [
      'flex-row items-start gap-2',
      'border-input bg-background rounded-lg border p-3',
      'active:bg-accent dark:bg-input/32 dark:active:bg-input/64',
      'disabled:opacity-disabled',
    ],
    /**
     * The checked border and tint, over the card. Native can't ease a color, so it fades in, in
     * the web's 150ms.
     */
    itemChecked: 'border-primary bg-accent absolute -inset-px rounded-lg border',
    /**
     * Holds an element child on the card's first line of `text-sm`, as the web's `[&>svg]:my-0.5`
     * and the indicators' margins do. Taller content is untouched.
     */
    itemChild: 'min-h-5 shrink justify-center',
    /** The text of `item`, which native can't style from the card: `text-sm` and the color. */
    itemLabel: 'text-foreground flex-1 font-sans text-sm',
  },
  variants: {
    checked: {
      // The tint comes from `itemChecked` alone, so dark mode matches the web's `bg-accent`.
      true: { item: 'dark:bg-transparent' },
    },
    invalid: {
      true: {
        item: 'border-destructive dark:border-destructive/50',
        itemChecked: 'border-transparent',
      },
    },
  },
});

/** Stretches a card under 44pt, such as one line of text in `p-3`, to a 44pt touch target. */
export const optionCardHitSlop = { bottom: 2, top: 2 };
