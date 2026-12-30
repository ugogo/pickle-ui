'use client';

import { ToggleGroup as ToggleGroupPrimitive } from '@base-ui/react/toggle-group';
import * as React from 'react';

import type { ToggleProps } from './Toggle';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { ToggleGroupContext } from './ToggleGroup.context';

const toggleGroup = tv({
  slots: {
    base: 'flex w-fit gap-1',
  },
  variants: {
    // The 44px hit area stops at each toggle along the group, so neighbors never share one.
    orientation: {
      horizontal: { base: '*:pointer-coarse:after:min-w-auto' },
      vertical: { base: 'flex-col *:pointer-coarse:after:min-h-auto' },
    },
  },
});

const styles = toggleGroup();

export type ToggleGroupProps<Value extends string = string> = Pick<
  ToggleProps,
  'size' | 'variant'
> &
  React.RefAttributes<HTMLDivElement> &
  ToggleGroupPrimitive.Props<Value> & {
    /** Keeps a toggle on: pressing the last one that is on does nothing. */
    required?: boolean;
  };

/**
 * Toggles that share one value, an array of the pressed ones' `value`. One is on at most, or
 * several with `multiple`; `required` keeps one on. `size` and `variant` reach every `Toggle`.
 */
function ToggleGroup<Value extends string>({
  className,
  onValueChange,
  orientation = 'horizontal',
  required = false,
  size = 'md',
  variant = 'ghost',
  ...props
}: ToggleGroupProps<Value>) {
  // Unlike coss, no item part: a `Toggle` goes in as is, like a `Checkbox` in its group.
  return (
    <ToggleGroupContext value={{ size, variant }}>
      <ToggleGroupPrimitive
        className={cn(styles.base({ orientation }), className)}
        data-size={size}
        data-slot="toggle-group"
        data-variant={variant}
        onValueChange={(value, eventDetails) => {
          if (required && value.length === 0) {
            eventDetails.cancel();
            return;
          }

          onValueChange?.(value, eventDetails);
        }}
        orientation={orientation}
        {...props}
      />
    </ToggleGroupContext>
  );
}

export { ToggleGroup };
