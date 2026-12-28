import { cardStyles } from '@pickle-ui/core/styles/card';
import { isValidElement } from 'react';
import { View } from 'react-native';

import { tv } from '../lib/tv';
import { flattenChildren } from './helpers/flattenChildren';
import { Text, type TextProps } from './Text';

const card = tv({
  extend: cardStyles,
  slots: {
    // The web's spacing around a `Card.Content`.
    base: 'gap-4 py-6 shadow-xs shadow-black/5',
    // Set here, not on the root: a view passes no text color down.
    title: 'text-card-foreground',
  },
  variants: {
    hasAction: {
      true: { header: 'flex-row items-start' },
    },
  },
});

const styles = card();

export type CardActionProps = React.ComponentProps<typeof View>;
export type CardContentProps = React.ComponentProps<typeof View>;
export type CardDescriptionProps = Omit<TextProps, 'tone' | 'variant'>;
export type CardFooterProps = React.ComponentProps<typeof View>;
export type CardHeaderProps = React.ComponentProps<typeof View>;
export type CardProps = React.ComponentProps<typeof View>;
export type CardTitleProps = Omit<TextProps, 'tone' | 'variant'>;

/** Sits beside the title. Put it directly in `Card.Header`, not in a component of your own. */
function CardAction({ className, ...props }: CardActionProps) {
  return <View className={styles.action({ className })} {...props} />;
}

function CardContent({ className, ...props }: CardContentProps) {
  return <View className={styles.content({ className })} {...props} />;
}

function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <Text className={styles.description({ className })} tone="muted" variant="body" {...props} />
  );
}

function CardFooter({ className, ...props }: CardFooterProps) {
  return <View className={styles.footer({ className })} {...props} />;
}

/**
 * Lays a `Card.Action` out beside the title and description, top-aligned,
 * like the web header's grid.
 */
function CardHeader({ children, className, ...props }: CardHeaderProps) {
  const actions: React.ReactNode[] = [];
  const rest: React.ReactNode[] = [];
  for (const child of flattenChildren(children)) {
    (isValidElement(child) && child.type === CardAction ? actions : rest).push(child);
  }

  const hasAction = actions.length > 0;

  return (
    <View className={styles.header({ className, hasAction })} {...props}>
      {hasAction ? <View className="flex-1 gap-1.5">{rest}</View> : children}
      {actions}
    </View>
  );
}

function CardRoot({ className, ...props }: CardProps) {
  return <View className={styles.base({ className })} {...props} />;
}

// Keeps the type scale's line height where the web sets `leading-none`: iOS
// clips a text's glyphs to its line box, and a heading font's ascenders rise
// above a line as tall as its font size.
function CardTitle({ className, ...props }: CardTitleProps) {
  return <Text className={styles.title({ className })} variant="h3" {...props} />;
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
