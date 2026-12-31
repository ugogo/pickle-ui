'use client';

import { Toggle as TogglePrimitive } from '@base-ui/react/toggle';
import { ToggleGroup as ToggleGroupPrimitive } from '@base-ui/react/toggle-group';
import { toggleStyles } from '@pickle-ui/core/styles/toggle';
import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { Button, type ButtonIconProps, type ButtonProps } from './Button';

const toggle = tv({
  compoundVariants: [
    // Only `outline` has borders to share: its toggles join into one control, as in a `Group`.
    {
      class: {
        group: [
          'joins-next:rounded-e-none',
          'joins-previous:rounded-s-none joins-previous:border-s-0',
        ],
      },
      orientation: 'horizontal',
      variant: 'outline',
    },
    {
      class: {
        group: [
          'joins-next:rounded-b-none',
          'joins-previous:rounded-t-none joins-previous:border-t-0',
        ],
      },
      orientation: 'vertical',
      variant: 'outline',
    },
  ],
  extend: toggleStyles,
  slots: {
    // Stronger than `Button`'s pressed look, close to its hover: a toggle stays on for good.
    base: [
      'data-pressed:bg-input dark:data-pressed:bg-foreground/15',
      // Forced colors drop the fill.
      'forced-colors:data-pressed:bg-[Highlight]',
      'forced-colors:data-pressed:text-[HighlightText]',
    ],
    group: ['w-fit', '*:focus-visible:z-1', 'aria-invalid:*:border-destructive/36'],
  },
  variants: {
    // The 44px hit area stops at each toggle along the group, so neighbors never share one.
    orientation: {
      horizontal: { group: '*:pointer-coarse:after:min-w-auto' },
      vertical: { group: '*:pointer-coarse:after:min-h-auto' },
    },
    variant: {
      // The same fill, opaque: a tint would show the surface under the button.
      outline: {
        base: [
          'data-pressed:bg-[color-mix(in_srgb,var(--color-popover)_90%,var(--color-foreground))]',
          'dark:data-pressed:bg-[color-mix(in_srgb,var(--color-popover)_85%,var(--color-foreground))]',
        ],
      },
    },
  },
});

const styles = toggle();

/** The look a `Toggle` takes when it sets none: its group's, or these defaults outside one. */
const ToggleLookContext = React.createContext<Required<Pick<ToggleProps, 'size' | 'variant'>>>({
  size: 'md',
  variant: 'outline',
});

export type ToggleGroupProps<Value extends string = string> = Pick<
  ToggleProps,
  'size' | 'variant'
> &
  React.RefAttributes<HTMLDivElement> &
  ToggleGroupPrimitive.Props<Value> & {
    /** Keeps a toggle on: pressing the last one that is on does nothing. */
    required?: boolean;
  };

export type ToggleIconProps = ButtonIconProps;

export type ToggleProps = Pick<VariantProps<typeof toggle>, 'variant'> &
  React.ComponentProps<typeof TogglePrimitive> & {
    size?: ButtonProps['size'];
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
  variant = 'outline',
  ...props
}: ToggleGroupProps<Value>) {
  const look = React.useMemo(() => ({ size, variant }), [size, variant]);

  // Unlike coss, no item part: a `Toggle` goes in as is, like a `Checkbox` in its group.
  return (
    <ToggleLookContext value={look}>
      <ToggleGroupPrimitive
        className={cn(styles.group({ orientation, variant }), className)}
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
    </ToggleLookContext>
  );
}

function ToggleIcon(props: ToggleIconProps) {
  return <Button.Icon data-slot="toggle-icon" {...props} />;
}

function ToggleRoot({ className, render, size, variant, ...props }: ToggleProps) {
  const inherited = React.use(ToggleLookContext);
  const look = { size: size ?? inherited.size, variant: variant ?? inherited.variant };

  return (
    <TogglePrimitive
      className={cn(styles.base({ variant: look.variant }), className)}
      data-slot="toggle"
      render={(toggleProps, state) => (
        <Button
          {...toggleProps}
          render={
            typeof render === 'function' ? (elementProps) => render(elementProps, state) : render
          }
          {...look}
        />
      )}
      {...props}
    />
  );
}

/**
 * A button that stays pressed: mute, favorite, bold. An icon alone needs an `icon` size and an
 * `aria-label`, which stays the same in both states. Use `Switch` for a setting.
 */
const Toggle = Object.assign(ToggleRoot, { Group: ToggleGroup, Icon: ToggleIcon });

export { Toggle };
