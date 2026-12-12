'use client';

import { Input as InputPrimitive } from '@base-ui/react/input';
import { cva } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '../../lib/utils';
import { fieldFrameClassName } from '../_internal/field-styles';

const inputVariants = cva(
  [
    'w-full min-w-0 leading-none',
    'placeholder:text-muted-foreground/72',
    // The browser's autofill colors are `!important`, so clip its background and repaint the text.
    'autofill:bg-clip-text',
    'autofill:[-webkit-text-fill-color:--theme(--color-foreground)]',
  ],
  {
    variants: {
      // Matches the `Button` height for the same size, so they line up side by side.
      size: {
        lg: 'h-9 px-3.5',
        md: 'h-8 px-3',
        sm: 'h-7 px-2.5',
      },
    },
  },
);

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
      unstyled ? 'outline-none' : fieldFrameClassName,
      inputVariants({ size: resolvedSize }),
      props.type === 'search' && [
        '[&::-webkit-search-cancel-button]:appearance-none',
        '[&::-webkit-search-decoration]:appearance-none',
        '[&::-webkit-search-results-button]:appearance-none',
        '[&::-webkit-search-results-decoration]:appearance-none',
      ],
      props.type === 'file' && [
        'text-muted-foreground',
        'file:me-3 file:bg-transparent file:font-medium file:text-foreground file:text-sm',
      ],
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
