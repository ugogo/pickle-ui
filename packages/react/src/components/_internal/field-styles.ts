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

export { fieldFrame };
