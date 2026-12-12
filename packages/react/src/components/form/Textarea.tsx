import * as React from 'react';

import { cn, type SlotClassNames } from '../../lib/utils';

type TextareaProps = React.ComponentProps<'textarea'> & {
  /** Class overrides for the inner `textarea`; `className` styles the control wrapper. */
  classNames?: SlotClassNames<'textarea'>;
  size?: 'lg' | 'md' | 'sm';
};

/**
 * Grows with its content (`field-sizing: content`) from three lines. Set
 * `rows` or a height class on `classNames.textarea` to change the minimum.
 * The control takes the width of its container, never the width of its text.
 */
function Textarea({ className, classNames, size = 'md', ...props }: TextareaProps) {
  return (
    <span
      className={cn(
        'border-input bg-background text-foreground ring-ring/24 relative inline-flex',
        'w-full rounded-lg border text-sm shadow-xs/5 transition-shadow',
        'contain-[inline-size]',
        'has-focus-visible:has-aria-invalid:border-destructive/64',
        'has-focus-visible:has-aria-invalid:ring-destructive/16',
        'has-focus-visible:border-ring has-focus-visible:ring-[3px]',
        'has-aria-invalid:border-destructive/36',
        'dark:bg-input/32 dark:has-aria-invalid:ring-destructive/24',
        'dark:not-has-disabled:not-has-focus-visible:not-has-aria-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)]',
        'not-dark:bg-clip-padding',
        'before:pointer-events-none before:absolute before:inset-0',
        'before:rounded-[calc(var(--radius-lg)-1px)]',
        'not-has-disabled:not-has-focus-visible:not-has-aria-invalid:before:shadow-[0_1px_--theme(--color-black/4%)]',
        'not-has-disabled:not-has-focus-visible:not-has-aria-invalid:hover:border-ring/50',
        'has-disabled:opacity-64',
        'has-[:disabled,:focus-visible,[aria-invalid]]:shadow-none',
        className,
      )}
      data-size={size}
      data-slot="textarea-control"
    >
      <textarea
        className={cn(
          'field-sizing-content min-h-17.5 w-full resize-none rounded-[inherit] px-3 py-2',
          'outline-none',
          'placeholder:text-muted-foreground/72',
          size === 'sm' && 'min-h-16 px-2.5',
          size === 'lg' && 'min-h-18',
          classNames?.textarea,
        )}
        data-slot="textarea"
        {...props}
      />
    </span>
  );
}

export { Textarea };
export type { TextareaProps };
