import { Input as InputPrimitive } from '@base-ui/react/input';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { field } from '../styles/field';

const input = tv({
  // A file input centers its text by line height, as coss does: the inner height at each size.
  compoundVariants: [
    { className: { base: 'leading-6.5' }, size: 'sm', type: 'file' },
    { className: { base: 'leading-7.5' }, size: 'md', type: 'file' },
    { className: { base: 'leading-8.5' }, size: 'lg', type: 'file' },
  ],
  // Unlike coss, one element: an inset shadow draws the highlight a wrapper held.
  slots: {
    base: [
      'w-full min-w-0 leading-none',
      'placeholder:text-muted-foreground/72',
      // The browser's autofill colors are `!important`, so clip its background and repaint the text.
      'autofill:bg-clip-text',
      'autofill:[-webkit-text-fill-color:--theme(--color-foreground)]',
    ],
  },
  variants: {
    // First, so the file input's color replaces the frame's.
    framed: {
      false: { base: 'outline-none' },
      true: { base: field.frame },
    },
    // Matches the `Button` height for the same size, so they line up side by side.
    size: {
      lg: { base: 'h-9 px-3.5' },
      md: { base: 'h-8 px-3' },
      sm: { base: 'h-7 px-2.5' },
    },
    type: {
      file: {
        base: [
          'text-muted-foreground',
          'file:me-3 file:font-medium file:text-foreground file:text-sm',
        ],
      },
      search: {
        base: [
          '[&::-webkit-search-cancel-button]:appearance-none',
          '[&::-webkit-search-results-button]:appearance-none',
          '[&::-webkit-search-results-decoration]:appearance-none',
        ],
      },
    },
  },
});

const styles = input();

type InputProps = Omit<InputPrimitive.Props & React.RefAttributes<HTMLInputElement>, 'size'> & {
  /**
   * Renders a plain `<input>`, for the `render` of a Base UI part that is the field. It ignores
   * what only Base UI reads: `onValueChange`, `render`, a function `className` or `style`.
   */
  nativeInput?: boolean;
  size?: 'lg' | 'md' | 'sm' | number;
  unstyled?: boolean;
};

/** A single-line text field. */
function Input({
  className,
  nativeInput = false,
  size = 'md',
  style,
  unstyled = false,
  ...props
}: InputProps) {
  const isNativeSize = typeof size === 'number';
  const resolvedSize = isNativeSize ? 'md' : size;
  const base = styles.base({
    framed: !unstyled,
    size: resolvedSize,
    // Any other type adds no class.
    type: props.type as 'file' | 'search' | undefined,
  });

  const inputProps = {
    'data-size': resolvedSize,
    'data-slot': 'input',
    size: isNativeSize ? size : undefined,
  };

  return nativeInput ? (
    <input
      {...inputProps}
      className={cn(base, typeof className === 'function' ? undefined : className)}
      style={typeof style === 'function' ? undefined : style}
      {...props}
    />
  ) : (
    <InputPrimitive {...inputProps} className={cn(base, className)} style={style} {...props} />
  );
}

export { Input };
export type { InputProps };
