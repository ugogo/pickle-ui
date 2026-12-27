import { badge as sharedBadge } from '@pickle-ui/core/styles/badge';
import { View } from 'react-native';
import { type VariantProps } from 'tailwind-variants/lite';

import { tv } from '../lib/tv';
import { Icon, IconLook, type IconProps } from './helpers/Icon';
import { labelText } from './helpers/labelText';

/** What only native draws; the rest is in the shared styles. */
const badge = tv({
  extend: sharedBadge,
  slots: {
    base: 'self-start',
    label: 'font-sans',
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
