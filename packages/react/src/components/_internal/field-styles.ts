import { cn } from '../../lib/utils';

/** Frame shared by the text fields; not part of the public API. `base.css` defines `field-*`. */
const fieldFrame = cn(
  'border-input bg-background text-foreground ring-ring/24 rounded-lg border',
  'text-sm outline-none transition-shadow',
  'not-dark:bg-clip-padding dark:bg-input/32',
  'shadow-xs/5 inset-shadow-[0_-1px_--theme(--color-black/4%)]',
  'dark:inset-shadow-[0_1px_--theme(--color-white/6%)]',
  'not-field-focus:not-field-invalid:not-field-disabled:hover:border-ring/50',
  'field-focus:border-ring field-focus:ring-[3px]',
  'field-invalid:border-destructive/36 field-invalid:ring-destructive/16',
  'field-focus:field-invalid:border-destructive/64',
  'field-disabled:opacity-64',
);

/** The label of a field or a toggle. `base.css` defines `label-disabled`. */
const fieldLabel = cn(
  'text-sm font-medium',
  'label-disabled:cursor-not-allowed label-disabled:opacity-64',
);

/** The disabled look of `Checkbox`, `Switch` and `RadioGroup.Item`. */
const fieldToggle = cn(
  'data-disabled:cursor-not-allowed',
  // A label around the toggle already fades both.
  'not-in-data-[slot=radio-label]:data-disabled:opacity-64',
);

export { fieldFrame, fieldLabel, fieldToggle };
