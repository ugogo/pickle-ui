'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { Icon, IconLook, type IconProps } from './helpers/Icon';

const badgeVariants = tv({
  base: [
    'relative inline-flex shrink-0 items-center justify-center gap-1',
    'whitespace-nowrap rounded-sm tabular-nums border border-transparent font-medium',
    'disabled:pointer-events-none disabled:opacity-64',
    '[button&,a&]:cursor-pointer [button&,a&]:select-none',
    '[button&,a&]:touch-manipulation [button&,a&]:pointer-coarse:after:absolute',
    '[button&,a&]:pointer-coarse:after:size-full',
    '[button&,a&]:pointer-coarse:after:min-h-11',
    '[button&,a&]:pointer-coarse:after:min-w-11',
  ],
  defaultVariants: { size: 'md', variant: 'default' },
  variants: {
    size: {
      lg: 'h-7 min-w-7 px-2 text-sm',
      md: 'h-6 min-w-6 px-1.5 text-xs',
      sm: 'h-5 min-w-5 px-1.5 text-caption',
    },
    variant: {
      default: 'bg-primary text-primary-foreground [button&,a&]:hover:bg-primary/90',
      destructive:
        'bg-destructive text-destructive-foreground [button&,a&]:hover:bg-destructive/90',
      error: 'bg-destructive-subtle text-destructive-subtle-foreground',
      info: 'bg-info-subtle text-info-subtle-foreground',
      outline: [
        'border-input bg-background text-foreground',
        'dark:bg-input/32 dark:[button&,a&]:hover:bg-input/48',
        '[button&,a&]:hover:bg-accent/50',
      ],
      secondary: 'bg-secondary text-secondary-foreground [button&,a&]:hover:bg-secondary/90',
      success: 'bg-success-subtle text-success-subtle-foreground',
      warning: 'bg-warning-subtle text-warning-subtle-foreground',
    },
  },
});

/** What `badgeVariants` can't hold, since it returns one string: the look of the icons. */
const badge = tv({
  slots: {
    icon: 'size-3 opacity-80',
  },
});

const styles = badge();

type BadgeIconProps = IconProps;

interface BadgeProps extends useRender.ComponentProps<'span'>, VariantProps<typeof badgeVariants> {}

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
