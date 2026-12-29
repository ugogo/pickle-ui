'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { badgeStyles } from '@pickle-ui/core/styles/badge';
import { type ReactNode } from 'react';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { flattenChildren } from './helpers/flattenChildren';
import { Icon, IconLook, type IconProps } from './helpers/Icon';

const badge = tv({
  extend: badgeStyles,
  slots: {
    base: [
      'inline-flex whitespace-nowrap',
      // A tint of its own text over any variant, on a badge that `render` makes a link or a button.
      '[a,button:enabled]:hover:bg-linear-to-r',
      '[a,button:enabled]:hover:from-current/4 [a,button:enabled]:hover:to-current/4',
    ],
    text: 'truncate',
  },
  variants: {
    variant: {
      // The red hides a lighter tint.
      destructive: {
        base: '[a,button:enabled]:hover:from-current/12 [a,button:enabled]:hover:to-current/12',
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
    children: <IconLook icon={styles.icon()}>{wrapText(children, styles.text())}</IconLook>,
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

/** Puts text in elements of its own: an ellipsis needs one, and draws none on a flex row. */
function wrapText(children: ReactNode, className: string) {
  const items: ReactNode[] = [];
  let text = '';

  const flush = () => {
    if (!text) return;

    items.push(
      <span className={className} data-slot="badge-text" key={`text-${items.length}`}>
        {text}
      </span>,
    );

    text = '';
  };

  // `{count} new` comes as several strings, which make one text.
  for (const child of flattenChildren(children)) {
    if (typeof child === 'string' || typeof child === 'number') {
      text += child;
    } else {
      flush();
      items.push(child);
    }
  }

  flush();

  return items;
}

/** A short label that tells a status, a count or a category. */
const Badge = Object.assign(BadgeRoot, { Icon: BadgeIcon });

export { Badge };
