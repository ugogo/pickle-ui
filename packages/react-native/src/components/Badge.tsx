import { View } from 'react-native';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { Icon, IconLook, type IconProps } from './helpers/Icon';
import { labelText } from './helpers/labelText';

const badge = tv({
  slots: {
    base: [
      'flex-row items-center justify-center gap-1 self-start rounded-sm border',
      'border-transparent',
    ],
    icon: 'size-3 opacity-80',
    label: 'font-sans font-medium',
  },
  variants: {
    size: {
      lg: { base: 'h-7 min-w-7 px-2', label: 'text-sm' },
      md: { base: 'h-6 min-w-6 px-1.5', label: 'text-xs' },
      sm: { base: 'h-5 min-w-5 px-1.5', label: 'text-caption' },
    },
    variant: {
      default: { base: 'bg-primary', label: 'text-primary-foreground' },
      destructive: { base: 'bg-destructive', label: 'text-destructive-foreground' },
      error: { base: 'bg-destructive-subtle', label: 'text-destructive-subtle-foreground' },
      info: { base: 'bg-info-subtle', label: 'text-info-subtle-foreground' },
      outline: { base: 'border-input bg-background dark:bg-input/32', label: 'text-foreground' },
      secondary: { base: 'bg-secondary', label: 'text-secondary-foreground' },
      success: { base: 'bg-success-subtle', label: 'text-success-subtle-foreground' },
      warning: { base: 'bg-warning-subtle', label: 'text-warning-subtle-foreground' },
    },
  },
});

export type BadgeIconProps = IconProps;

export type BadgeProps = React.ComponentProps<typeof View> &
  VariantProps<typeof badge> & {
    /** Text is wrapped in the label, and `Badge.Icon` takes its color. */
    children: React.ReactNode;
    labelClassName?: string;
  };

function BadgeRoot({
  children,
  className,
  labelClassName,
  size = 'md',
  variant = 'default',
  ...props
}: BadgeProps) {
  const styles = badge({ size, variant });
  const label = styles.label({ className: labelClassName });

  return (
    <View className={styles.base({ className })} {...props}>
      <IconLook icon={styles.icon()} label={label}>
        {labelText(children, label)}
      </IconLook>
    </View>
  );
}

/** A short label that tells a status, a count or a category. */
const Badge = Object.assign(BadgeRoot, { Icon });

export { Badge };
