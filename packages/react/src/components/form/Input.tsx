'use client';

import { Input as InputPrimitive } from '@base-ui/react/input';
import * as React from 'react';

import { cn, type SlotClassNames } from '../../lib/utils';
import { fieldFrameClassName } from '../_internal/field-styles';

// Matches the `Button` height for the same size, so they line up side by side.
const inputControlHeights = {
  lg: 'h-9',
  md: 'h-8',
  sm: 'h-7',
} as const;

// An inset shadow covers the browser's autofill color, which no background can.
const inputAutofillClassName = [
  'autofill:inset-shadow-[0_0_0_100vmax_color-mix(in_oklab,var(--color-foreground)_4%,var(--color-background))]',
  'dark:autofill:inset-shadow-[0_0_0_100vmax_color-mix(in_oklab,var(--color-foreground)_8%,var(--color-background))]',
];

type InputProps = Omit<InputPrimitive.Props & React.RefAttributes<HTMLInputElement>, 'size'> & {
  /** @deprecated Use `className`: it styles the `input`, the only element. */
  classNames?: SlotClassNames<'input'>;
  nativeInput?: boolean;
  size?: 'lg' | 'md' | 'sm' | number;
  /** Drops the frame, for an input inside one: `InputGroup.Input`. */
  unstyled?: boolean;
};

function Input({
  className,
  classNames,
  nativeInput = false,
  size = 'md',
  style,
  unstyled = false,
  ...props
}: InputProps) {
  const resolvedSize = typeof size === 'number' ? 'md' : size;

  const inputProps = {
    className: cn(
      'w-full min-w-0 px-3 leading-none',
      'placeholder:text-muted-foreground/72',
      inputControlHeights[resolvedSize],
      resolvedSize === 'sm' && 'px-2.5',
      resolvedSize === 'lg' && 'px-3.5',
      unstyled
        ? [
            'outline-none',
            // Keeps the browser's autofill color off an input that draws no frame.
            '[transition:background-color_5000000s_ease-in-out_0s]',
          ]
        : [fieldFrameClassName, inputAutofillClassName],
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
      classNames?.input,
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
