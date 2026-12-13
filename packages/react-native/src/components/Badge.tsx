import { Children, isValidElement } from 'react';
import { Text, View } from 'react-native';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';

// Same variants and sizes as `Badge` in @pickle-ui/react.
const badge = tv({
  defaultVariants: { size: 'md', variant: 'default' },
  slots: {
    base: [
      'flex-row items-center justify-center gap-1 self-start rounded-sm border',
      'border-transparent',
    ],
    label: 'font-sans font-medium',
  },
  variants: {
    size: {
      lg: { base: 'h-7 min-w-7 px-2', label: 'text-sm' },
      md: { base: 'h-6 min-w-6 px-1.5', label: 'text-xs' },
      sm: { base: 'h-5 min-w-5 px-1.5', label: 'text-[10px] leading-3' },
    },
    variant: {
      default: { base: 'bg-primary', label: 'text-primary-foreground' },
      destructive: { base: 'bg-destructive', label: 'text-destructive-foreground' },
      error: { base: 'bg-destructive-subtle', label: 'text-destructive-subtle-foreground' },
      expired: { base: 'bg-secondary', label: 'text-secondary-foreground' },
      failed: { base: 'bg-destructive-subtle', label: 'text-destructive-subtle-foreground' },
      info: { base: 'bg-info-subtle', label: 'text-info-subtle-foreground' },
      inProgress: { base: 'bg-info-subtle', label: 'text-info-subtle-foreground' },
      inReview: { base: 'bg-warning-subtle', label: 'text-warning-subtle-foreground' },
      outline: { base: 'border-input bg-background dark:bg-input/32', label: 'text-foreground' },
      pending: { base: 'bg-warning-subtle', label: 'text-warning-subtle-foreground' },
      secondary: { base: 'bg-secondary', label: 'text-secondary-foreground' },
      submitted: { base: 'bg-info-subtle', label: 'text-info-subtle-foreground' },
      success: { base: 'bg-success-subtle', label: 'text-success-subtle-foreground' },
      warning: { base: 'bg-warning-subtle', label: 'text-warning-subtle-foreground' },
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
    <View className={styles.base({ className })} {...props}>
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
