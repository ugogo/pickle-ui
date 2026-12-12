import { cva } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '../../lib/utils';
import { fieldFrameClassName } from '../_internal/field-styles';

const textareaVariants = cva(
  [
    fieldFrameClassName,
    'field-sizing-content block w-full resize-none py-2',
    'contain-[inline-size]',
    'placeholder:text-muted-foreground/72',
  ],
  {
    variants: {
      size: {
        lg: 'min-h-18.5 px-3',
        md: 'min-h-18 px-3',
        sm: 'min-h-16.5 px-2.5',
      },
    },
  },
);

type TextareaProps = React.ComponentProps<'textarea'> & {
  size?: 'lg' | 'md' | 'sm';
};

/**
 * Grows with its content (`field-sizing: content`) from three lines. Set
 * `rows` or a height class to change the minimum.
 * It takes the width of its container, never the width of its text.
 */
function Textarea({ className, size = 'md', ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(textareaVariants({ size }), className)}
      data-size={size}
      data-slot="textarea"
      {...props}
    />
  );
}

export { Textarea };
export type { TextareaProps };
