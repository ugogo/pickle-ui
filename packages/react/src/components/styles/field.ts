import { cn } from '../../lib/utils';

const label = cn(
  'text-sm font-medium',
  'label-disabled:cursor-not-allowed label-disabled:opacity-disabled',
);

/**
 * Shared look for the form controls and their labels; not part of the public API.
 * `base.css` defines `field-*` and `label-disabled`.
 */
const field = {
  /** The box, track or circle of `Checkbox`, `Switch` and `RadioGroup.Item`. */
  control: cn(
    'inline-flex shrink-0 items-center',
    'data-disabled:cursor-not-allowed',
    // A label around the control already fades both.
    'not-in-[label[data-slot]:has(>input:disabled)]:data-disabled:opacity-disabled',
  ),
  /** The label around a `control` and its text, which sits in a `span` so a link in it gets no gap. */
  // Unlike coss, the label wraps the control, so the control, the gap and the text all toggle it.
  controlLabel: cn(label, 'flex w-fit cursor-pointer items-center gap-2'),
  /** The frame of the text fields. */
  frame: cn(
    'border-input bg-background text-foreground rounded-lg border',
    // Unlike coss, 14px at every width, as on phones: no `sm:` step.
    'text-sm',
    'not-dark:bg-clip-padding dark:bg-input/32',
    'shadow-xs/5 inset-shadow-[0_-1px_--theme(--color-black/4%)]',
    'dark:inset-shadow-[0_1px_--theme(--color-white/6%)]',
    'not-field-focus:not-field-invalid:not-field-disabled:hover:border-ring/50',
    // The input inside a frame draws no outline of its own: the frame draws it.
    'field-focus:border-ring field-focus:focus-outline',
    'field-invalid:border-destructive/36',
    'field-focus:field-invalid:border-destructive/64',
    'field-focus:field-invalid:outline-destructive',
    'field-disabled:opacity-disabled',
  ),
  /** The label of a field. */
  label,
};

export { field };
