import { tv } from '../tv';

/**
 * The cards of `RadioCards` and `CheckboxCards`. Both packages extend it: ADR 0002. The web joins
 * `item` and `itemLabel` on one element.
 */
export const optionCardStyles = tv({
  slots: {
    item: [
      'border-input bg-background dark:bg-input/32',
      'flex flex-row items-start gap-2 rounded-lg border p-3',
    ],
    itemLabel: 'text-foreground text-sm',
  },
});
