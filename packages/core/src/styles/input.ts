import { tv } from '../tv';
import { textFieldStyles } from './field';

/** The frame is in `fieldStyles`. */
export const inputStyles = tv({
  extend: textFieldStyles,
  variants: {
    // Matches the `Button` height for the same size, so they line up side by side.
    size: {
      lg: { base: 'h-10' },
      md: { base: 'h-9' },
      sm: { base: 'h-8' },
    },
  },
});
