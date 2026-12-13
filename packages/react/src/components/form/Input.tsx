'use client';

import { Input as InputPrimitive } from '@base-ui/react/input';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { field } from '../styles/field';

const input = tv({
  base: [
    'w-full min-w-0',
    'placeholder:text-muted-foreground/72',
    // The browser's autofill colors are `!important`, so clip its background and repaint the text.
    'autofill:bg-clip-text',
    'autofill:[-webkit-text-fill-color:--theme(--color-foreground)]',
  ],
  variants: {
    // First, so the file input's color replaces the frame's. `leading-none` comes after the frame,
    // whose `text-sm` would drop it.
    framed: {
      false: 'leading-none outline-none',
      true: [field.frame, 'leading-none'],
    },
    // Matches the `Button` height for the same size, so they line up side by side.
    size: {
      lg: 'h-9 px-3.5',
      md: 'h-8 px-3',
      sm: 'h-7 px-2.5',
    },
    type: {
      file: [
        'text-muted-foreground',
        'file:me-3 file:bg-transparent file:font-medium file:text-foreground file:text-sm',
      ],
      search: [
        '[&::-webkit-search-cancel-button]:appearance-none',
        '[&::-webkit-search-decoration]:appearance-none',
        '[&::-webkit-search-results-button]:appearance-none',
        '[&::-webkit-search-results-decoration]:appearance-none',
      ],
    },
  },
});

type InputProps = Omit<InputPrimitive.Props & React.RefAttributes<HTMLInputElement>, 'size'> & {
  nativeInput?: boolean;
  size?: 'lg' | 'md' | 'sm' | number;
  unstyled?: boolean;
};

function Input({
  className,
  nativeInput = false,
  size = 'md',
  style,
  unstyled = false,
  ...props
}: InputProps) {
  const resolvedSize = typeof size === 'number' ? 'md' : size;
  const inputProps = {
    className: cn(
      input({
        framed: !unstyled,
        size: resolvedSize,
        // Any other type adds no class.
        type: props.type as 'file' | 'search' | undefined,
      }),
      className,
    ),
    'data-size': resolvedSize,
    'data-slot': 'input',
    size: typeof size === 'number' ? size : undefined,
  };

  return nativeInput ? (
    <input {...inputProps} style={typeof style === 'function' ? undefined : style} {...props} />
  ) : (
    <InputPrimitive {...inputProps} style={style} {...props} />
  );
}

export { Input, InputPrimitive };
export type { InputProps };
