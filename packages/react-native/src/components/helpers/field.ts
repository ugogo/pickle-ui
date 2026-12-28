import { fieldStyles } from '@pickle-ui/core/styles/field';

import { tv } from '../../lib/tv';

/** Shared look for the form controls, like the web's `field`. */
export const field = tv({
  extend: fieldStyles,
  slots: {
    /** The pressable row of a `Checkbox` or a `RadioGroup.Item`, with or without a label. */
    controlRow: 'disabled:opacity-disabled',
    /** The label is measured at the row's full width unless it shrinks. */
    controlRowLabel: 'shrink',
    /** The focus look of a framed `TextInput`: Uniwind's `focus:` follows its focus by itself. */
    focus: 'outline-0 focus:border-ring focus:outline-3 focus:outline-ring/24',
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
    labelled: {
      false: { controlRow: 'self-start' },
      true: { controlRow: fieldStyles().controlLabel() },
    },
  },
});
