import * as React from 'react';

import { cn } from '../../lib/utils';
import { fieldFrameClassName } from '../_internal/field-styles';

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
      className={cn(
        fieldFrameClassName,
        'field-sizing-content block min-h-18 w-full resize-none px-3 py-2',
        'contain-[inline-size]',
        'placeholder:text-muted-foreground/72',
        size === 'sm' && 'min-h-16.5 px-2.5',
        size === 'lg' && 'min-h-18.5',
        className,
      )}
      data-size={size}
      data-slot="textarea"
      {...props}
    />
  );
}

export { Textarea };
export type { TextareaProps };
