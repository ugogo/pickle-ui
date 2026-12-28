import { tv } from '../tv';

/** Both packages extend it: ADR 0002. The frame is in `fieldStyles`. */
export const textareaStyles = tv({
  slots: {
    base: 'w-full py-2',
  },
  variants: {
    size: {
      lg: { base: 'min-h-18.5 px-3' },
      md: { base: 'min-h-18 px-3' },
      sm: { base: 'min-h-16.5 px-2.5' },
    },
  },
});
