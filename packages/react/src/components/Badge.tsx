'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { badge as sharedBadge } from '@pickle-ui/core/styles/badge';
import { type ClassValue } from 'clsx';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { Icon, IconLook, type IconProps } from './helpers/Icon';

/** What only the web draws, mostly for a badge that is a link or a button. */
const badge = tv({
  extend: sharedBadge,
  slots: {
    base: [
      'relative inline-flex shrink-0 whitespace-nowrap tabular-nums',
      'disabled:pointer-events-none disabled:opacity-64',
      '[button&,a&]:cursor-pointer [button&,a&]:select-none',
      '[button&,a&]:touch-manipulation [button&,a&]:pointer-coarse:after:absolute',
      '[button&,a&]:pointer-coarse:after:size-full',
      '[button&,a&]:pointer-coarse:after:min-h-11',
      '[button&,a&]:pointer-coarse:after:min-w-11',
    ],
  },
  variants: {
    variant: {
      default: { base: '[button&,a&]:hover:bg-primary/90' },
      destructive: { base: '[button&,a&]:hover:bg-destructive/90' },
      outline: {
        base: ['[button&,a&]:hover:bg-accent/50', 'dark:[button&,a&]:hover:bg-input/48'],
      },
      secondary: { base: '[button&,a&]:hover:bg-secondary/90' },
    },
  },
});

type BadgeVariants = VariantProps<typeof badge>;

/** The classes of a badge as one string, for an element `Badge` doesn't render. */
const badgeVariants = Object.assign(
  ({ className, size, variant }: BadgeVariants & { className?: ClassValue } = {}) => {
    const styles = badge({ size, variant });

    return cn(styles.base(), styles.label(), className);
  },
  { variants: badge.variants },
);

type BadgeIconProps = IconProps;

interface BadgeProps extends BadgeVariants, useRender.ComponentProps<'span'> {}

function BadgeIcon(props: BadgeIconProps) {
  return <Icon data-slot="badge-icon" {...props} />;
}

function BadgeRoot({
  children,
  className,
  ref,
  render,
  size = 'md',
  variant = 'default',
  ...props
}: BadgeProps) {
  const styles = badge({ size, variant });

  const defaultProps = {
    children: <IconLook className={styles.icon()}>{children}</IconLook>,
    className: badgeVariants({ className, size, variant }),
    'data-size': size,
    'data-slot': 'badge',
    'data-variant': variant,
  };

  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(defaultProps, props),
    ref,
    render,
  });
}

/** A short label that tells a status, a count or a category. */
const Badge = Object.assign(BadgeRoot, { Icon: BadgeIcon });

export { Badge, badgeVariants };
export type { BadgeIconProps, BadgeProps };
