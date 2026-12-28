'use client';

import type * as React from 'react';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cardStyles } from '@pickle-ui/core/styles/card';

import { tv } from '../lib/tv';
import { type TextProps, textVariants } from './Text';

const card = tv({
  extend: cardStyles,
  slots: {
    action: 'col-start-2 row-span-2 row-start-1',
    base: 'text-card-foreground',
    header: 'grid items-start has-data-[slot=card-action]:grid-cols-[1fr_auto]',
  },
});

const styles = card();

export type CardActionProps = React.ComponentProps<'div'>;
export type CardContentProps = React.ComponentProps<'div'>;
export type CardDescriptionProps = Pick<TextProps, 'truncate' | 'weight'> &
  useRender.ComponentProps<'p'>;
export type CardFooterProps = React.ComponentProps<'div'>;
export type CardHeaderProps = React.ComponentProps<'div'>;
export type CardProps = useRender.ComponentProps<'div'>;
export type CardTitleProps = Pick<TextProps, 'truncate' | 'weight'> &
  useRender.ComponentProps<'h3'>;

function CardAction({ className, ...props }: CardActionProps) {
  return <div className={styles.action({ className })} data-slot="card-action" {...props} />;
}

function CardContent({ className, ...props }: CardContentProps) {
  return <div className={styles.content({ className })} data-slot="card-content" {...props} />;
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
      className: styles.description({ className }),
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
  return <div className={styles.footer({ className })} data-slot="card-footer" {...props} />;
}

function CardHeader({ className, ...props }: CardHeaderProps) {
  return <div className={styles.header({ className })} data-slot="card-header" {...props} />;
}

function CardRoot({ className, ref, render, ...props }: CardProps) {
  const defaultProps = { className: styles.base({ className }), 'data-slot': 'card' };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    ref,
    render,
  });
}

function CardTitle({ className, ref, render, truncate, weight, ...props }: CardTitleProps) {
  const defaultProps = {
    ...textProps({ className: styles.title({ className }), truncate, variant: 'h3', weight }),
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
    className: textVariants({ className, tone, truncate, variant, weight }),
    'data-tone': tone,
    'data-truncate': truncate ? '' : undefined,
    'data-variant': variant,
    'data-weight': weight,
  };
}

/** A framed surface for one subject: a title, its content and its actions. */
const Card = Object.assign(CardRoot, {
  Action: CardAction,
  Content: CardContent,
  Description: CardDescription,
  Footer: CardFooter,
  Header: CardHeader,
  Title: CardTitle,
});

export { Card };
