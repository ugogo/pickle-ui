'use client';

import { Field } from '@base-ui/react/field';
import { mergeProps } from '@base-ui/react/merge-props';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { field } from '../styles/field';

const textarea = tv({
  slots: {
    base: [
      'field-sizing-content block w-full resize-none py-2',
      'contain-[inline-size]',
      'placeholder:text-muted-foreground/72',
    ],
  },
  variants: {
    framed: {
      false: { base: 'outline-none' },
      true: { base: field.frame },
    },
    size: {
      lg: { base: 'min-h-18.5 px-3.5' },
      md: { base: 'min-h-18 px-3' },
      sm: { base: 'min-h-16.5 px-2.5' },
    },
  },
});

const styles = textarea();

type TextareaProps = React.ComponentProps<'textarea'> & {
  size?: 'lg' | 'md' | 'sm';
  /** Drops the frame, for a textarea inside a frame of your own. `InputGroup.Textarea` sets it. */
  unstyled?: boolean;
};

/**
 * Starts between two and three lines tall and grows with its content (`field-sizing: content`).
 * Set a `min-h-*` class to change the minimum: `field-sizing: content` ignores `rows`.
 * It takes the width of its container, never the width of its text.
 */
function Textarea({
  className,
  defaultValue,
  disabled,
  id,
  name,
  ref,
  size = 'md',
  unstyled = false,
  value,
  ...props
}: TextareaProps) {
  return (
    // Through `Field.Control`, the field describes it and disables it.
    <Field.Control
      defaultValue={defaultValue}
      disabled={disabled}
      id={id}
      name={name}
      ref={ref}
      render={(controlProps: React.ComponentProps<'textarea'>) => (
        <textarea
          {...mergeProps(controlProps, props)}
          className={cn(styles.base({ framed: !unstyled, size }), className)}
          data-size={size}
          data-slot="textarea"
        />
      )}
      value={value}
    />
  );
}

export { Textarea };
export type { TextareaProps };
