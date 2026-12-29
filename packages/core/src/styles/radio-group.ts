import { tv } from '../tv';

/** Both packages extend it: ADR 0002. */
export const radioGroupStyles = tv({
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
      false: { item: 'dark:bg-input/32' },
      true: { item: 'border-primary' },
    },
    size: {
      md: { indicator: 'size-2', item: 'size-4' },
      sm: { indicator: 'size-1.5', item: 'size-3.5' },
    },
  },
});
