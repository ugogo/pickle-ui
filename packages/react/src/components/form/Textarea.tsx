import * as React from 'react';

import { cn, type SlotClassNames } from '../../lib/utils';
import { fieldFrameClassName } from '../_internal/field-styles';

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
      className={cn(fieldFrameClassName, 'inline-flex w-full contain-[inline-size]', className)}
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
