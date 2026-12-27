'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { badgeStyles } from '@pickle-ui/core/styles/badge';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { Icon, IconLook, type IconProps } from './helpers/Icon';

const badge = tv({
  extend: badgeStyles,
  slots: {
    base: [
      'inline-flex shrink-0 whitespace-nowrap tabular-nums',
      'disabled:pointer-events-none disabled:opacity-64',
    ],
  },
});

type BadgeIconProps = IconProps;

interface BadgeProps extends useRender.ComponentProps<'span'>, VariantProps<typeof badge> {}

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
    className: cn(styles.base(), styles.label(), className),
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

export { Badge };
export type { BadgeIconProps, BadgeProps };
