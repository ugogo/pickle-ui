import { cardStyles } from '@pickle-ui/core/styles/card';
import { isValidElement } from 'react';
import { View } from 'react-native';

import { flattenChildren } from './helpers/flattenChildren';
import { Text, type TextProps } from './Text';

const styles = cardStyles();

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

function CardHeader({ children, className, ...props }: CardHeaderProps) {
  const actions: React.ReactNode[] = [];
  const text: React.ReactNode[] = [];
  for (const child of flattenChildren(children)) {
    (isValidElement(child) && child.type === CardAction ? actions : text).push(child);
  }

  return (
    <View className={styles.header({ className })} {...props}>
      <View className={styles.headerText()}>{text}</View>
      {actions}
    </View>
  );
}

function CardRoot({ className, ...props }: CardProps) {
  return <View className={styles.base({ className })} {...props} />;
}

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
