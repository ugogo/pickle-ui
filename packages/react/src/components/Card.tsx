'use client';

import type * as React from 'react';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cardStyles } from '@pickle-ui/core/styles/card';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { type TextProps, textVariants } from './Text';

const card = tv({
  extend: cardStyles,
  slots: {
    // A tint over the fill, on a card that `render` makes a link or a button.
    base: [
      '[a,button:enabled]:hover:bg-linear-to-r',
      '[a,button:enabled]:hover:from-current/4 [a,button:enabled]:hover:to-current/4',
    ],
  },
  variants: {
    size: {
      md: {},
      sm: { title: 'text-sm tracking-normal' },
    },
  },
});

const styles = card();

export type CardContentProps = React.ComponentProps<'div'>;
export type CardDescriptionProps = Pick<TextProps, 'truncate' | 'weight'> &
  useRender.ComponentProps<'p'>;
export type CardFooterProps = React.ComponentProps<'div'>;
export type CardHeaderProps = React.ComponentProps<'div'>;
export type CardProps = useRender.ComponentProps<'div'>;
export type CardTitleProps = Pick<TextProps, 'truncate' | 'weight'> &
  useRender.ComponentProps<'h3'> &
  VariantProps<typeof card>;

function CardContent({ className, ...props }: CardContentProps) {
  return <div className={cn(styles.content(), className)} data-slot="card-content" {...props} />;
}

function CardDescription({
  className,
  ref,
  render,
  truncate,
  weight,
  ...props
}: CardDescriptionProps) {
  const defaultProps = {
    ...textProps({
      className: cn(styles.description(), className),
      tone: 'muted',
      truncate,
      variant: 'body',
      weight,
    }),
    'data-slot': 'card-description',
  };

  return useRender({
    defaultTagName: 'p',
    props: mergeProps<'p'>(defaultProps, props),
    ref,
    render,
  });
}

function CardFooter({ className, ...props }: CardFooterProps) {
  return <div className={cn(styles.footer(), className)} data-slot="card-footer" {...props} />;
}

function CardHeader({ className, ...props }: CardHeaderProps) {
  return <div className={cn(styles.header(), className)} data-slot="card-header" {...props} />;
}

function CardRoot({ className, ref, render, ...props }: CardProps) {
  const defaultProps = { className: cn(styles.base(), className), 'data-slot': 'card' };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    ref,
    render,
  });
}

function CardTitle({
  className,
  ref,
  render,
  size = 'md',
  truncate,
  weight,
  ...props
}: CardTitleProps) {
  const defaultProps = {
    ...textProps({
      className: cn(styles.title({ size }), className),
      truncate,
      variant: 'h3',
      weight,
    }),
    'data-size': size,
    'data-slot': 'card-title',
  };

  return useRender({
    defaultTagName: 'h3',
    props: mergeProps<'h3'>(defaultProps, props),
    ref,
    render,
  });
}

// What `Text` renders on its element, for the parts that render their own.
function textProps({
  className,
  tone,
  truncate,
  variant,
  weight,
}: Pick<TextProps, 'className' | 'tone' | 'truncate' | 'variant' | 'weight'>) {
  return {
    className: cn(textVariants({ tone, truncate, variant, weight }), className),
    'data-tone': tone,
    'data-truncate': truncate ? '' : undefined,
    'data-variant': variant,
    'data-weight': weight,
  };
}

/** A framed surface for one subject: a title, its content and a footer. */
const Card = Object.assign(CardRoot, {
  Content: CardContent,
  Description: CardDescription,
  Footer: CardFooter,
  Header: CardHeader,
  Title: CardTitle,
});

export { Card };
