'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { badgeStyles } from '@pickle-ui/core/styles/badge';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { Icon, IconLook, type IconProps } from './helpers/Icon';
import { wrapText } from './helpers/wrapText';

const badge = tv({
  extend: badgeStyles,
  slots: {
    base: [
      // Hugs its text in a flex column too. React Native's layout engine ignores `fit-content`.
      'inline-flex w-fit whitespace-nowrap',
      // A tint of its own text over any variant, on a badge that `render` makes a link or a button.
      '[a,button:enabled]:hover:bg-linear-to-r',
      '[a,button:enabled]:hover:from-current/4 [a,button:enabled]:hover:to-current/4',
    ],
    text: 'truncate',
  },
  variants: {
    variant: {
      // Opaque, as `Button`'s.
      outline: {
        base: 'dark:bg-[color-mix(in_srgb,var(--color-card)_97.5%,var(--color-foreground))]',
      },
    },
  },
});

export type BadgeIconProps = IconProps;

export type BadgeProps = useRender.ComponentProps<'span'> & VariantProps<typeof badge>;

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
    children: (
      <IconLook icon={styles.icon()}>{wrapText(children, styles.text(), 'badge-text')}</IconLook>
    ),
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
