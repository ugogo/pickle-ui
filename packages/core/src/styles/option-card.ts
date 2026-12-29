import { tv } from '../tv';

/**
 * The cards of `RadioCards` and `CheckboxCards`. Both packages extend it: ADR 0002. The web joins
 * `item`, `itemChecked` and `itemLabel` on one element.
 */
export const optionCardStyles = tv({
  compoundVariants: [
    {
      className: { item: 'active:bg-accent dark:active:bg-input/64' },
      disabled: false,
      readOnly: false,
    },
  ],
  slots: {
    item: ['border-input bg-background', 'flex flex-row items-start gap-2 rounded-lg border p-3'],
    /** The checked border and tint. React Native draws it on a layer of its own, which fades. */
    itemChecked: '',
    itemLabel: 'text-foreground text-sm',
  },
  variants: {
    checked: {
      false: { item: 'dark:bg-input/32' },
      true: { itemChecked: 'border-primary bg-accent' },
    },
    disabled: {
      true: { item: 'opacity-disabled' },
    },
    /** Only the web has read-only cards. */
    readOnly: { true: {} },
  },
});
