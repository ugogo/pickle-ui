import { tv } from '../tv';
import { textFieldStyles } from './field';

/** Both packages extend it: ADR 0002. The frame is in `fieldStyles`. */
export const inputStyles = tv({
  extend: textFieldStyles,
  variants: {
    // Matches the `Button` height for the same size, so they line up side by side.
    size: {
      lg: { base: 'h-9' },
      md: { base: 'h-8' },
      sm: { base: 'h-7' },
    },
  },
});
