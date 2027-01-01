import { cardStyles } from '@pickle-ui/core/styles/card';
import { View } from 'react-native';

import { cn } from '../lib/cn';
import { Text, type TextProps } from './text';

const styles = cardStyles();

export type CardContentProps = React.ComponentProps<typeof View>;
export type CardDescriptionProps = Omit<TextProps, 'tone' | 'variant'>;
export type CardFooterProps = React.ComponentProps<typeof View>;
export type CardHeaderProps = React.ComponentProps<typeof View>;
export type CardProps = React.ComponentProps<typeof View>;
export type CardTitleProps = Omit<TextProps, 'tone' | 'variant'>;

function CardContent({ className, ...props }: CardContentProps) {
  return <View className={cn(styles.content(), className)} {...props} />;
}

function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <Text className={cn(styles.description(), className)} tone="muted" variant="body" {...props} />
  );
}

function CardFooter({ className, ...props }: CardFooterProps) {
  return <View className={cn(styles.footer(), className)} {...props} />;
}

function CardHeader({ className, ...props }: CardHeaderProps) {
  return <View className={cn(styles.header(), className)} {...props} />;
}

function CardRoot({ className, ...props }: CardProps) {
  return <View className={cn(styles.base(), className)} {...props} />;
}

function CardTitle({ className, ...props }: CardTitleProps) {
  return <Text className={cn(styles.title(), className)} variant="h3" {...props} />;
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
