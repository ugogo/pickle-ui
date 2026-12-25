'use client';

import type * as React from 'react';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { tv } from '../lib/tv';
import { type TextProps, textVariants } from './Text';

const card = tv({
  slots: {
    action: 'col-start-2 row-span-2 row-start-1 inline-flex self-start justify-self-end',
    base: [
      'bg-card text-card-foreground relative flex flex-col rounded-2xl border',
      'shadow-xs/5',
      'not-dark:bg-clip-padding',
      'before:pointer-events-none before:absolute before:inset-0',
      'before:rounded-[calc(var(--radius-2xl)-1px)]',
      'before:shadow-[0_1px_--theme(--color-black/4%)]',
      'dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
    ],
    // `in-*` matches a card at any height, so `not-in-*` leaves out a card nested in the one it means.
    content: [
      'flex-1 p-6',
      'in-[[data-slot=card]:has(>[data-slot=card-footer]:not(.border-t))]:not-in-[[data-slot=card]:has(>[data-slot=card-footer]:not(.border-t))_[data-slot=card]:not(:has(>[data-slot=card-footer]:not(.border-t)))]:pb-0',
      'in-[[data-slot=card]:has(>[data-slot=card-header]:not(.border-b))]:not-in-[[data-slot=card]:has(>[data-slot=card-header]:not(.border-b))_[data-slot=card]:not(:has(>[data-slot=card-header]:not(.border-b)))]:pt-0',
    ],
    description: 'text-sm',
    footer: [
      'flex items-center p-6',
      'in-[[data-slot=card]:has(>[data-slot=card-content])]:not-in-[[data-slot=card]:has(>[data-slot=card-content])_[data-slot=card]:not(:has(>[data-slot=card-content]))]:pt-4',
    ],
    header: [
      'grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 p-6',
      'in-[[data-slot=card]:has(>[data-slot=card-content])]:not-in-[[data-slot=card]:has(>[data-slot=card-content])_[data-slot=card]:not(:has(>[data-slot=card-content]))]:pb-4',
      'has-data-[slot=card-action]:grid-cols-[1fr_auto]',
    ],
    title: 'font-heading leading-none',
  },
});

const styles = card();

type CardActionProps = React.ComponentProps<'div'>;
type CardContentProps = React.ComponentProps<'div'>;
type CardDescriptionProps = Pick<TextProps, 'truncate' | 'weight'> & useRender.ComponentProps<'p'>;
type CardFooterProps = React.ComponentProps<'div'>;
type CardHeaderProps = React.ComponentProps<'div'>;
type CardProps = useRender.ComponentProps<'div'>;
type CardTitleProps = Pick<TextProps, 'truncate' | 'weight'> & useRender.ComponentProps<'h3'>;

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
export type {
  CardActionProps,
  CardContentProps,
  CardDescriptionProps,
  CardFooterProps,
  CardHeaderProps,
  CardProps,
  CardTitleProps,
};
