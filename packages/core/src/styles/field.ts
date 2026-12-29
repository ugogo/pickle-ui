import { tv } from '../tv';

/** What `inputStyles` and `textareaStyles` extend: they differ only in height. */
export const textFieldStyles = tv({
  slots: {
    base: 'w-full',
  },
  variants: {
    size: {
      lg: { base: 'px-3.5' },
      md: { base: 'px-3' },
      sm: { base: 'px-2.5' },
    },
  },
});

/**
 * The look the form controls share. Each package adds its own classes to it, for its controls:
 * ADR 0002. The frame's states stay in each package: the web reads them from the input inside
 * the frame, with `:has()`.
 */
export const fieldStyles = tv({
  slots: {
    /** The row of a `Checkbox` or a `RadioGroup.Item` and its label, whose text can wrap. */
    controlLabel: 'flex flex-row items-start gap-2',
    /** The border, fill and shadow of the text fields. */
    frame: [
      'border-input bg-background text-foreground dark:bg-input/32',
      'rounded-lg border shadow-xs',
    ],
  },
});
