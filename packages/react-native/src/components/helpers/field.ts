import { tv } from '../../lib/tv';

/** Shared look for the text fields, like the web's `field.frame`. */
export const field = tv({
  slots: {
    /** The focus look of a framed `TextInput`: Uniwind's `focus:` follows its focus by itself. */
    focus: 'outline-0 focus:border-ring focus:outline-3 focus:outline-ring/24',
    /** The border, fill and shadow. */
    frame: [
      'border-input bg-background dark:bg-input/32 w-full rounded-lg border',
      'shadow-xs shadow-black/5',
    ],
  },
  variants: {
    disabled: {
      true: { frame: 'opacity-disabled' },
    },
    invalid: {
      true: {
        focus: 'focus:border-destructive/64 focus:outline-destructive/16',
        frame: 'border-destructive/36',
      },
    },
  },
});
