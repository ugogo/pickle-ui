import { tv } from '../tv';

/** Both packages extend it: ADR 0002. */
export const checkboxStyles = tv({
  slots: {
    base: [
      'border-input bg-background items-center justify-center',
      'rounded-[.25rem] border shadow-xs',
    ],
    indicator: 'absolute -inset-px flex items-center justify-center rounded-[.25rem]',
  },
  variants: {
    checked: {
      false: { base: 'dark:bg-input/32' },
      true: {},
    },
    size: {
      md: { base: 'size-4.5' },
      sm: { base: 'size-3.5' },
    },
  },
});
