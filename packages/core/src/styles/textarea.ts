import { tv } from '../tv';
import { textFieldStyles } from './field';

/** Both packages extend it: ADR 0002. The frame is in `fieldStyles`. */
export const textareaStyles = tv({
  extend: textFieldStyles,
  slots: {
    base: 'py-2',
  },
  variants: {
    size: {
      lg: { base: 'min-h-18.5' },
      md: { base: 'min-h-18' },
      sm: { base: 'min-h-16.5' },
    },
  },
});
