/**
 * The frame every text field draws: border, background, shadow, inset
 * highlight, and the hover, focus, invalid and disabled states. Tailwind reads
 * whole class names, so the states are written once per way of finding the
 * control. `field-styles.test.ts` checks the three stay one frame.
 */
const fieldSurfaceClassName = [
  'border-input bg-background text-foreground ring-ring/24 relative rounded-lg',
  'border text-sm shadow-xs/5 transition-shadow',
  'dark:bg-input/32',
  'not-dark:bg-clip-padding',
  'before:pointer-events-none before:absolute before:inset-0',
  'before:rounded-[calc(var(--radius-lg)-1px)]',
];

/** For an element that is the control itself: `Select.Trigger`. */
const fieldControlFrameClassName = [
  fieldSurfaceClassName,
  'outline-none',
  'focus-visible:border-ring focus-visible:ring-[3px]',
  'aria-invalid:border-destructive/36',
  'focus-visible:aria-invalid:border-destructive/64',
  'focus-visible:aria-invalid:ring-destructive/16',
  'dark:aria-invalid:ring-destructive/24',
  'data-disabled:opacity-64',
  'data-disabled:shadow-none focus-visible:shadow-none aria-invalid:shadow-none',
  'not-data-disabled:not-focus-visible:not-aria-invalid:hover:border-ring/50',
  'not-data-disabled:not-focus-visible:not-aria-invalid:before:shadow-[0_1px_--theme(--color-black/4%)]',
  'dark:not-data-disabled:not-focus-visible:not-aria-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)]',
];

/** For an element wrapping its control: `Input`, `Textarea`, `Combobox.Chips`. */
const fieldFrameClassName = [
  fieldSurfaceClassName,
  'has-focus-visible:border-ring has-focus-visible:ring-[3px]',
  'has-aria-invalid:border-destructive/36',
  'has-focus-visible:has-aria-invalid:border-destructive/64',
  'has-focus-visible:has-aria-invalid:ring-destructive/16',
  'dark:has-aria-invalid:ring-destructive/24',
  'has-disabled:opacity-64',
  'has-[:disabled,:focus-visible,[aria-invalid]]:shadow-none',
  'not-has-disabled:not-has-focus-visible:not-has-aria-invalid:hover:border-ring/50',
  'not-has-disabled:not-has-focus-visible:not-has-aria-invalid:before:shadow-[0_1px_--theme(--color-black/4%)]',
  'dark:not-has-disabled:not-has-focus-visible:not-has-aria-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)]',
];

/**
 * For `InputGroup`, which reads only its inputs: a focused addon button
 * leaves the frame alone.
 */
const fieldGroupFrameClassName = [
  fieldSurfaceClassName,
  'has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-[3px]',
  'has-[input[aria-invalid]]:border-destructive/36',
  'has-[input:focus-visible]:has-[input[aria-invalid]]:border-destructive/64',
  'has-[input:focus-visible]:has-[input[aria-invalid]]:ring-destructive/16',
  'dark:has-[input[aria-invalid]]:ring-destructive/24',
  'has-[input:disabled]:opacity-64',
  'has-[input:disabled,input:focus-visible,input[aria-invalid]]:shadow-none',
  'not-has-[input:disabled]:not-has-[input:focus-visible]:not-has-[input[aria-invalid]]:hover:border-ring/50',
  'not-has-[input:disabled]:not-has-[input:focus-visible]:not-has-[input[aria-invalid]]:before:shadow-[0_1px_--theme(--color-black/4%)]',
  'dark:not-has-[input:disabled]:not-has-[input:focus-visible]:not-has-[input[aria-invalid]]:before:shadow-[0_-1px_--theme(--color-white/6%)]',
];

export { fieldControlFrameClassName, fieldFrameClassName, fieldGroupFrameClassName };
