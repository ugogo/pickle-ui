import { tv } from '../../lib/tv';

/** Shared look for the text fields, like the web's `field.frame`. */
export const field = tv({
  compoundVariants: [
    {
      className: { frame: 'border-destructive/64 outline-destructive' },
      focused: true,
      invalid: true,
    },
  ],
  slots: {
    /** The focus look of a framed `TextInput`: Uniwind's `focus:` follows its focus by itself. */
    focus: 'outline-0 focus:border-ring focus:outline-2 focus:outline-ring',
    /** The border, fill and shadow. */
    frame: [
      'border-input bg-background dark:bg-input/32 w-full rounded-lg border',
      'shadow-xs shadow-black/5',
    ],
  },
  variants: {
    disabled: {
      true: { frame: 'opacity-64' },
    },
    /** The same focus look on a frame whose input sits inside it, as in `InputGroup`. */
    focused: {
      true: { frame: 'border-ring outline-ring outline-2' },
    },
    invalid: {
      true: {
        focus: 'focus:border-destructive/64 focus:outline-destructive',
        frame: 'border-destructive/36',
      },
    },
  },
});
