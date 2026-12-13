import { Children, isValidElement } from 'react';
import { Text, View } from 'react-native';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';

// Same variants and sizes as `Badge` in @pickle-ui/react.
const badge = tv({
  defaultVariants: { size: 'md', variant: 'default' },
  slots: {
    label: 'font-sans font-medium',
    root: [
      'flex-row items-center justify-center gap-1 self-start rounded-sm border',
      'border-transparent',
    ],
  },
  variants: {
    size: {
      lg: { label: 'text-sm', root: 'h-7 min-w-7 px-2' },
      md: { label: 'text-xs', root: 'h-6 min-w-6 px-1.5' },
      sm: { label: 'text-[10px] leading-3', root: 'h-5 min-w-5 px-1.5' },
    },
    variant: {
      default: { label: 'text-primary-foreground', root: 'bg-primary' },
      destructive: { label: 'text-destructive-foreground', root: 'bg-destructive' },
      error: { label: 'text-destructive-subtle-foreground', root: 'bg-destructive-subtle' },
      expired: { label: 'text-secondary-foreground', root: 'bg-secondary' },
      failed: { label: 'text-destructive-subtle-foreground', root: 'bg-destructive-subtle' },
      info: { label: 'text-info-subtle-foreground', root: 'bg-info-subtle' },
      inProgress: { label: 'text-info-subtle-foreground', root: 'bg-info-subtle' },
      inReview: { label: 'text-warning-subtle-foreground', root: 'bg-warning-subtle' },
      outline: { label: 'text-foreground', root: 'border-input bg-background dark:bg-input/32' },
      pending: { label: 'text-warning-subtle-foreground', root: 'bg-warning-subtle' },
      secondary: { label: 'text-secondary-foreground', root: 'bg-secondary' },
      submitted: { label: 'text-info-subtle-foreground', root: 'bg-info-subtle' },
      success: { label: 'text-success-subtle-foreground', root: 'bg-success-subtle' },
      warning: { label: 'text-warning-subtle-foreground', root: 'bg-warning-subtle' },
    },
  },
});

export type BadgeProps = React.ComponentProps<typeof View> &
  VariantProps<typeof badge> & {
    /** Text is wrapped in the label; other children, such as icons, render as they are. */
    children: React.ReactNode;
    labelClassName?: string;
  };

export function Badge({
  children,
  className,
  labelClassName,
  size = 'md',
  variant = 'default',
  ...props
}: BadgeProps) {
  const styles = badge({ size, variant });

  return (
    <View className={styles.root({ className })} {...props}>
      {Children.map(children, (child) =>
        typeof child === 'string' || typeof child === 'number' ? (
          <Text className={styles.label({ className: labelClassName })}>{child}</Text>
        ) : isValidElement(child) ? (
          child
        ) : null,
      )}
    </View>
  );
}
