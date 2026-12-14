'use client';

import { Field } from '@base-ui/react/field';
import { mergeProps } from '@base-ui/react/merge-props';
import * as React from 'react';

import { tv } from '../../lib/tv';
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
    // First, so the size's padding comes after the frame's classes.
    framed: {
      false: { base: 'outline-none' },
      true: { base: field.frame },
    },
    size: {
      lg: { base: 'min-h-18.5 px-3' },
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
 * Grows with its content (`field-sizing: content`) from three lines. Set a
 * `min-h-*` class to change the minimum: `field-sizing: content` ignores `rows`.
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
          className={styles.base({ className, framed: !unstyled, size })}
          data-size={size}
          data-slot="textarea"
          // Base UI names a control after its field; one with a name of its own keeps it.
          name={name ?? controlProps.name}
        />
      )}
      value={value}
    />
  );
}

export { Textarea };
export type { TextareaProps };
