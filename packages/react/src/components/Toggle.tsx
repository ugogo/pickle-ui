'use client';

import { Toggle as TogglePrimitive } from '@base-ui/react/toggle';
import * as React from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { Button, type ButtonIconProps, type ButtonProps } from './Button';
import { ToggleGroupContext } from './ToggleGroup.context';

const toggle = tv({
  slots: {
    // Stronger than `Button`'s pressed look, close to its hover: a toggle stays on for good.
    base: [
      'data-pressed:bg-input dark:data-pressed:bg-foreground/16',
      // Forced colors drop the fill.
      'forced-colors:data-pressed:bg-[Highlight]',
      'forced-colors:data-pressed:text-[HighlightText]',
    ],
  },
  variants: {
    variant: {
      ghost: {},
      // The same fill, opaque: a tint would show the surface under the button.
      outline: {
        base: [
          'data-pressed:bg-[color-mix(in_srgb,var(--color-popover)_90%,var(--color-foreground))]',
          'dark:data-pressed:bg-[color-mix(in_srgb,var(--color-card)_84%,var(--color-foreground))]',
        ],
      },
      secondary: {},
    },
  },
});

const styles = toggle();

export type ToggleIconProps = ButtonIconProps;

export type ToggleProps = React.ComponentProps<typeof TogglePrimitive> &
  VariantProps<typeof toggle> & {
    size?: ButtonProps['size'];
  };

function ToggleIcon(props: ToggleIconProps) {
  return <Button.Icon data-slot="toggle-icon" {...props} />;
}

function ToggleRoot({ className, render, size, variant, ...props }: ToggleProps) {
  const group = React.use(ToggleGroupContext);
  const look = { size: size ?? group.size, variant: variant ?? group.variant };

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
const Toggle = Object.assign(ToggleRoot, { Icon: ToggleIcon });

export { Toggle };
