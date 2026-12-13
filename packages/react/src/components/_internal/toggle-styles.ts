import { cn } from '../../lib/utils';

/** Shared look for `Checkbox`, `Switch` and `RadioGroup`; not part of the public API. */
const toggle = {
  control: cn('data-disabled:cursor-not-allowed data-disabled:opacity-64'),
  /**
   * Follows the hidden input Base UI renders after the control, whether the label comes next or
   * wraps both. Fades the text, not the label: a wrapped control already fades itself.
   */
  label: cn(
    'text-sm leading-none font-medium',
    '[input:disabled+&,&:has(>input:disabled)]:cursor-not-allowed',
    '[input:disabled+&,&:has(>input:disabled)]:text-foreground/64',
  ),
};

export { toggle };
