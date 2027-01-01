import { badgeStyles } from '@pickle-ui/core/styles/badge';
import { View } from 'react-native';
import { type VariantProps } from 'tailwind-variants/lite';

import { cn } from '../lib/cn';
import { tv } from '../lib/tv';
import { Icon, IconLook, type IconProps } from './helpers/icon';

const badge = tv({
  extend: badgeStyles,
  slots: {
    label: 'shrink font-sans',
  },
  variants: {
    // The web's dark fill is opaque.
    variant: { outline: { base: 'dark:bg-input/32' } },
  },
});

export type BadgeIconProps = IconProps;

export type BadgeProps = React.ComponentProps<typeof View> &
  VariantProps<typeof badge> & {
    /** Text is wrapped in the label, and `Badge.Icon` takes its color. */
    children: React.ReactNode;
    classNames?: Partial<Record<'label', string>>;
  };

function BadgeIcon(props: BadgeIconProps) {
  return <Icon {...props} />;
}

function BadgeRoot({
  children,
  className,
  classNames,
  size = 'md',
  variant = 'default',
  ...props
}: BadgeProps) {
  const styles = badge({ size, variant });

  return (
    <View className={cn(styles.base(), className)} {...props}>
      <IconLook
        icon={styles.icon()}
        label={cn(styles.label(), classNames?.label)}
        numberOfLines={1}
      >
        {children}
      </IconLook>
    </View>
  );
}

/**
 * A short label that tells a status, a count or a category. Alone in a column, it stretches as a
 * `Button` does: give it `self-start`.
 */
const Badge = Object.assign(BadgeRoot, { Icon: BadgeIcon });

export { Badge };
