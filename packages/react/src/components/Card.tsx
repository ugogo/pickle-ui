'use client';

import type * as React from 'react';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cardStyles } from '@pickle-ui/core/styles/card';
import { isValidElement } from 'react';

import { tv } from '../lib/tv';
import { flattenChildren } from './helpers/flattenChildren';
import { type TextProps, textVariants } from './Text';

const card = tv({
  extend: cardStyles,
  slots: {
    // Not a flex column: a truncated title would widen a card that sits in a grid.
    headerText: 'grid grid-cols-1',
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

/** Sits beside the title. Put it directly in `Card.Header`, not in a component of your own. */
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

function CardHeader({ children, className, ...props }: CardHeaderProps) {
  const actions: React.ReactNode[] = [];
  const text: React.ReactNode[] = [];
  for (const child of flattenChildren(children)) {
    (isValidElement(child) && child.type === CardAction ? actions : text).push(child);
  }

  return (
    <div className={styles.header({ className })} data-slot="card-header" {...props}>
      <div className={styles.headerText()}>{text}</div>
      {actions}
    </div>
  );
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
