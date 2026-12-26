import { createContext, isValidElement, use } from 'react';
import { View } from 'react-native';

import { tv } from '../lib/tv';
import { flattenChildren } from './helpers/flattenChildren';
import { Text, type TextProps } from './Text';

const card = tv({
  // A line on a part splits the gap around it, as the web's padding does: 24pt on the outer side,
  // and on the inner side 16pt, or 24pt without content.
  compoundVariants: [
    {
      className: { footer: 'mt-2 pt-4', header: 'mb-2 pb-4', headerWithAction: 'mb-2 pb-4' },
      hasLine: true,
      withoutContent: false,
    },
    {
      className: { footer: '-mt-6 pt-6', header: '-mb-6 pb-6', headerWithAction: '-mb-6 pb-6' },
      hasLine: true,
      withoutContent: true,
    },
  ],
  slots: {
    action: 'self-start',
    base: 'border-border bg-card gap-4 rounded-2xl border py-6 shadow-xs shadow-black/5',
    content: 'px-6',
    description: 'text-sm',
    footer: 'flex-row items-center px-6',
    header: 'gap-1.5 px-6',
    headerText: 'flex-1 gap-1.5',
    headerWithAction: 'flex-row items-start gap-4 px-6',
    title: 'text-card-foreground font-heading',
  },
  variants: {
    hasLine: { true: {} },
    withoutContent: {
      true: { base: 'gap-12' },
    },
  },
});

const styles = card();

/** Whether the card holds only a header and a footer, which then sit further apart. */
const WithoutContentContext = createContext(false);

export type CardActionProps = React.ComponentProps<typeof View>;
export type CardContentProps = React.ComponentProps<typeof View>;
export type CardDescriptionProps = Omit<TextProps, 'tone' | 'variant'>;
export type CardFooterProps = React.ComponentProps<typeof View>;
export type CardHeaderProps = React.ComponentProps<typeof View>;
export type CardProps = React.ComponentProps<typeof View>;
export type CardTitleProps = Omit<TextProps, 'tone' | 'variant'>;

// The parts sit in a column with `gap-4` and their own side padding, which
// reproduces the web's spacing between header, content and footer.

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
  const withoutContent = use(WithoutContentContext);
  const hasLine = hasClass(className, 'border-t');

  return <View className={styles.footer({ className, hasLine, withoutContent })} {...props} />;
}

/**
 * Lays a `Card.Action` out beside the title and description, top-aligned,
 * like the web header's grid.
 */
function CardHeader({ children, className, ...props }: CardHeaderProps) {
  const withoutContent = use(WithoutContentContext);
  const hasLine = hasClass(className, 'border-b');
  const actions: React.ReactNode[] = [];
  const rest: React.ReactNode[] = [];
  for (const child of flattenChildren(children)) {
    (isValidElement(child) && child.type === CardAction ? actions : rest).push(child);
  }

  if (actions.length === 0) {
    return (
      <View className={styles.header({ className, hasLine, withoutContent })} {...props}>
        {children}
      </View>
    );
  }

  return (
    <View className={styles.headerWithAction({ className, hasLine, withoutContent })} {...props}>
      <View className={styles.headerText()}>{rest}</View>
      {actions}
    </View>
  );
}

function CardRoot({ children, className, ...props }: CardProps) {
  const withoutContent = flattenChildren(children).every(
    (child) => isValidElement(child) && (child.type === CardFooter || child.type === CardHeader),
  );

  return (
    <WithoutContentContext value={withoutContent}>
      <View className={styles.base({ className, withoutContent })} {...props}>
        {children}
      </View>
    </WithoutContentContext>
  );
}

// Keeps the type scale's line height where the web sets `leading-none`: iOS
// clips a text's glyphs to its line box, and a heading font's ascenders rise
// above a line as tall as its font size.
function CardTitle({ className, ...props }: CardTitleProps) {
  return <Text className={styles.title({ className })} variant="h3" {...props} />;
}

function hasClass(className: string | undefined, name: string) {
  return className?.split(/\s+/).includes(name);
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
