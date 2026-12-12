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

type InputProps = Omit<InputPrimitive.Props & React.RefAttributes<HTMLInputElement>, 'size'> & {
  /** Class overrides for the inner `input`; `className` styles the control wrapper. */
  classNames?: SlotClassNames<'input'>;
  nativeInput?: boolean;
  size?: 'lg' | 'md' | 'sm' | number;
  unstyled?: boolean;
};

type ResolvedSize = keyof typeof inputControlHeights;

function getControlClassName({
  className,
  size,
  unstyled,
}: {
  className: InputProps['className'];
  size: ResolvedSize;
  unstyled: boolean;
}) {
  return (
    cn(
      !unstyled &&
        cn(
          inputControlHeights[size],
          fieldFrameClassName,
          'inline-flex w-full',
          'has-autofill:bg-foreground/4 dark:has-autofill:bg-foreground/8',
        ),
      className,
    ) || undefined
  );
}

function getInputClassName({
  inputClassNames,
  size,
  type,
  unstyled,
}: {
  inputClassNames: string | undefined;
  size: ResolvedSize;
  type: React.HTMLInputTypeAttribute | undefined;
  unstyled: boolean;
}) {
  return cn(
    unstyled
      ? cn(
          'w-full min-w-0 rounded-[inherit] px-3 leading-none outline-none',
          '[transition:background-color_5000000s_ease-in-out_0s]',
          'placeholder:text-muted-foreground/72',
          inputControlHeights[size],
          size === 'sm' && 'px-2.5',
          size === 'lg' && 'px-3.5',
        )
      : cn(
          'min-h-0 rounded-[inherit] px-3 leading-none outline-none size-full',
          '[transition:background-color_5000000s_ease-in-out_0s]',
          'placeholder:text-muted-foreground/72',
          size === 'sm' && 'px-2.5',
          size === 'lg' && 'px-3.5',
        ),
    type === 'search' && [
      '[&::-webkit-search-cancel-button]:appearance-none',
      '[&::-webkit-search-decoration]:appearance-none',
      '[&::-webkit-search-results-button]:appearance-none',
      '[&::-webkit-search-results-decoration]:appearance-none',
    ],
    type === 'file' && [
      'text-muted-foreground',
      'file:me-3 file:bg-transparent file:font-medium file:text-foreground file:text-sm',
    ],
    inputClassNames,
  );
}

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
  const inputClassName = getInputClassName({
    inputClassNames: classNames?.input,
    size: resolvedSize,
    type: props.type,
    unstyled,
  });

  return (
    <span
      className={getControlClassName({
        className,
        size: resolvedSize,
        unstyled,
      })}
      data-size={resolvedSize}
      data-slot="input-control"
    >
      {nativeInput ? (
        <input
          className={inputClassName}
          data-slot="input"
          size={typeof size === 'number' ? size : undefined}
          style={typeof style === 'function' ? undefined : style}
          {...props}
        />
      ) : (
        <InputPrimitive
          className={inputClassName}
          data-slot="input"
          size={typeof size === 'number' ? size : undefined}
          style={style}
          {...props}
        />
      )}
    </span>
  );
}

export { Input, InputPrimitive };
export type { InputProps };
