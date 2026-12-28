import { tv } from '../tv';

/** Both packages extend it: ADR 0002. The frame is in `fieldStyles`. */
export const inputStyles = tv({
  slots: {
    base: 'w-full',
  },
  variants: {
    // Matches the `Button` height for the same size, so they line up side by side.
    size: {
      lg: { base: 'h-9 px-3.5' },
      md: { base: 'h-8 px-3' },
      sm: { base: 'h-7 px-2.5' },
    },
  },
});
