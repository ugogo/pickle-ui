import { tv } from '../tv';

/** Both packages use it as is: ADR 0002. */
export const separatorStyles = tv({
  slots: {
    base: 'bg-border shrink-0',
  },
  variants: {
    orientation: {
      horizontal: { base: 'h-px w-full' },
      vertical: { base: 'w-px self-stretch' },
    },
  },
});
