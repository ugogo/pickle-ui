import { tv } from '../tv';

/** Both packages extend it: ADR 0002. */
export const radioGroupStyles = tv({
  // Centered on the first line of the label, 20px high.
  compoundVariants: [
    { className: { item: 'mt-0.5' }, labelled: true, size: 'md' },
    { className: { item: 'mt-[3px]' }, labelled: true, size: 'sm' },
  ],
  slots: {
    base: 'gap-2',
    indicator: 'bg-primary rounded-full',
    item: [
      'border-control bg-background shrink-0 items-center justify-center',
      'rounded-full border',
    ],
  },
  variants: {
    checked: {
      false: { item: 'dark:bg-input/32 shadow-xs' },
      true: { item: 'border-primary' },
    },
    disabled: {
      true: { item: 'shadow-none' },
    },
    labelled: { true: {} },
    size: {
      md: { indicator: 'size-2', item: 'size-4' },
      sm: { indicator: 'size-1.5', item: 'size-3.5' },
    },
  },
});
