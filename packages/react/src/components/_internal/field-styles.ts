/**
 * The frame every text field draws: border, background, shadow, inset
 * highlight, and the hover, focus, invalid and disabled states. The
 * `field-*` variants in `base.css` find the control from the frame.
 */
export const fieldFrameClassName = [
  'border-input bg-background text-foreground ring-ring/24 relative rounded-lg',
  'border text-sm shadow-xs/5 transition-shadow',
  'dark:bg-input/32',
  'not-dark:bg-clip-padding',
  'before:pointer-events-none before:absolute before:inset-0',
  'before:rounded-[calc(var(--radius-lg)-1px)]',
  'field-focus:border-ring field-focus:ring-[3px]',
  'field-invalid:border-destructive/36',
  'field-focus:field-invalid:border-destructive/64',
  'field-focus:field-invalid:ring-destructive/16',
  'dark:field-invalid:ring-destructive/24',
  'field-disabled:opacity-64',
  'field-disabled:shadow-none field-focus:shadow-none field-invalid:shadow-none',
  'not-field-disabled:not-field-focus:not-field-invalid:hover:border-ring/50',
  'not-field-disabled:not-field-focus:not-field-invalid:before:shadow-[0_1px_--theme(--color-black/4%)]',
  'dark:not-field-disabled:not-field-focus:not-field-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)]',
];
