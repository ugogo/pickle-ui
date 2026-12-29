import { tv } from '../tv';

/** Both packages extend it: ADR 0002. */
export const checkboxStyles = tv({
  // Centered on the first line of the label, 20px high.
  compoundVariants: [
    { className: { base: 'mt-px' }, labelled: true, size: 'md' },
    { className: { base: 'mt-[3px]' }, labelled: true, size: 'sm' },
  ],
  slots: {
    base: [
      'border-control bg-background relative shrink-0 items-center justify-center',
      'rounded-xs border shadow-xs',
    ],
    indicator: 'absolute -inset-px flex items-center justify-center rounded-xs',
  },
  variants: {
    checked: {
      false: { base: 'dark:bg-input/32' },
      true: { base: 'shadow-none' },
    },
    disabled: {
      true: { base: 'shadow-none' },
    },
    indeterminate: {
      false: { indicator: 'bg-primary' },
    },
    labelled: { true: {} },
    size: {
      md: { base: 'size-4.5' },
      sm: { base: 'size-3.5' },
    },
  },
});
