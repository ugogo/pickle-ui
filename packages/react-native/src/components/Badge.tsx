import { badgeStyles } from '@pickle-ui/core/styles/badge';
import { use } from 'react';
import { View } from 'react-native';
import { type VariantProps } from 'tailwind-variants/lite';

import { cn } from '../lib/cn';
import { tv } from '../lib/tv';
import { Icon, IconLook, type IconProps } from './helpers/Icon';
import { InRowContext } from './helpers/InRowContext';

const badge = tv({
  extend: badgeStyles,
  slots: {
    label: 'shrink font-sans',
  },
  variants: {
    // Elsewhere it would stretch to its column. A row centers it.
    inRow: { false: { base: 'self-start' } },
  },
});

export type BadgeIconProps = IconProps;

export type BadgeProps = Omit<VariantProps<typeof badge>, 'inRow'> &
  React.ComponentProps<typeof View> & {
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
  const isInRow = use(InRowContext);
  const styles = badge({ inRow: isInRow, size, variant });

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

/** A short label that tells a status, a count or a category. */
const Badge = Object.assign(BadgeRoot, { Icon: BadgeIcon });

export { Badge };
