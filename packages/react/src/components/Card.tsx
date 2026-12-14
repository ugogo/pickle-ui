import type * as React from 'react';

import { type useRender } from '@base-ui/react/use-render';

import { tv } from '../lib/tv';
import { RenderElement } from './helpers/render-element';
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
    content: [
      'flex-1 p-6',
      'in-[[data-slot=card]:has(>[data-slot=card-footer]:not(.border-t))]:pb-0',
      'in-[[data-slot=card]:has(>[data-slot=card-header]:not(.border-b))]:pt-0',
    ],
    description: 'text-muted-foreground text-sm',
    footer: 'flex items-center p-6 in-[[data-slot=card]:has(>[data-slot=card-content])]:pt-4',
    header: [
      'grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 p-6',
      'in-[[data-slot=card]:has(>[data-slot=card-content])]:pb-4',
      'has-data-[slot=card-action]:grid-cols-[1fr_auto]',
    ],
    title: 'font-heading leading-none font-semibold text-balance',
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

function CardDescription({ className, truncate, weight, ...props }: CardDescriptionProps) {
  return (
    <RenderElement
      {...textProps({
        className: styles.description({ className }),
        tone: 'muted',
        truncate,
        variant: 'body',
        weight,
      })}
      data-slot="card-description"
      defaultTagName="p"
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: CardFooterProps) {
  return <div className={styles.footer({ className })} data-slot="card-footer" {...props} />;
}

function CardHeader({ className, ...props }: CardHeaderProps) {
  return <div className={styles.header({ className })} data-slot="card-header" {...props} />;
}

function CardRoot({ className, ...props }: CardProps) {
  return (
    <RenderElement
      className={styles.base({ className })}
      data-slot="card"
      defaultTagName="div"
      {...props}
    />
  );
}

function CardTitle({ className, truncate, weight, ...props }: CardTitleProps) {
  return (
    <RenderElement
      {...textProps({ className: styles.title({ className }), truncate, variant: 'h3', weight })}
      data-slot="card-title"
      defaultTagName="h3"
      {...props}
    />
  );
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

const Card = Object.assign(CardRoot, {
  Action: CardAction,
  Content: CardContent,
  Description: CardDescription,
  Footer: CardFooter,
  Header: CardHeader,
  Title: CardTitle,
});

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
export type {
  CardActionProps,
  CardContentProps,
  CardDescriptionProps,
  CardFooterProps,
  CardHeaderProps,
  CardProps,
  CardTitleProps,
};
