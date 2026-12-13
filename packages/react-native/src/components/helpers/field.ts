import { cva } from 'class-variance-authority';

/** Shared look for the text fields, like the web's `field.frame`. */
export const field = {
  /** The focus look of a framed `TextInput`: Uniwind's `focus:` follows its focus by itself. */
  focus: cva('outline-0 focus:border-ring focus:outline-3 focus:outline-ring/24', {
    variants: {
      invalid: { true: 'focus:border-destructive/64 focus:outline-destructive/16' },
    },
  }),
  /** The border, fill and shadow. */
  frame: cva(
    [
      'border-input bg-background dark:bg-input/32 w-full rounded-lg border',
      'shadow-xs shadow-black/5',
    ],
    {
      variants: {
        disabled: { true: 'opacity-64' },
        invalid: { true: 'border-destructive/36' },
      },
    },
  ),
};
