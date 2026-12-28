import { fieldStyles } from '@pickle-ui/core/styles/field';

import { tv } from '../../lib/tv';

/** Shared look for the form controls, like the web's `field`. */
export const field = tv({
  compoundVariants: [
    {
      className: { frame: 'border-destructive/64 outline-destructive' },
      focused: true,
      invalid: true,
    },
  ],
  extend: fieldStyles,
  slots: {
    /** The pressable row of a `Checkbox` or a `RadioGroup.Item`, with or without a label. */
    controlRow: 'disabled:opacity-disabled',
    /** The label is measured at the row's full width unless it shrinks. */
    controlRowLabel: 'shrink',
    /** The focus look of a framed `TextInput`: Uniwind's `focus:` follows its focus by itself. */
    focus: 'outline-0 focus:border-ring focus:outline-2 focus:outline-ring',
  },
  variants: {
    disabled: {
      true: { frame: 'opacity-disabled' },
    },
    /** The same focus look, for a frame around its input, as in `InputGroup`. */
    focused: {
      true: { frame: 'border-ring outline-ring outline-2' },
    },
    invalid: {
      true: {
        focus: 'focus:border-destructive/64 focus:outline-destructive',
        frame: 'border-destructive/36',
      },
    },
    labelled: {
      false: { controlRow: 'self-start' },
      true: { controlRow: fieldStyles().controlLabel() },
    },
  },
});
