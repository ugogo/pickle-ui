import { tv } from '../../lib/tv';

/**
 * Shared look for the cards of `RadioCards` and `CheckboxCards`, like the web's `choice`. `checked`
 * and `invalid` stand in for `data-checked` and `aria-invalid`, and `active:` for `hover:`.
 */
export const choice = tv({
  slots: {
    item: [
      'flex-row items-center gap-2',
      'border-input bg-background rounded-lg border p-3',
      'active:bg-accent dark:bg-input/32 dark:active:bg-input/64',
      'disabled:opacity-64',
    ],
    /** The text of `item`, which native can't style from the card: `text-sm` and the color. */
    itemLabel: 'text-foreground flex-1 font-sans text-sm',
  },
  variants: {
    checked: {
      true: { item: 'border-primary bg-accent dark:bg-accent' },
    },
    invalid: {
      true: { item: 'border-destructive dark:border-destructive/50' },
    },
  },
});

/** Stretches a card under 44pt, such as one line of text in `p-3`, to a 44pt touch target. */
export const choiceHitSlop = { bottom: 2, top: 2 };
