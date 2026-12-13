import { View } from 'react-native';

import { tv } from '../lib/tv';

const separator = tv({
  slots: {
    root: 'bg-border shrink-0',
  },
  variants: {
    orientation: {
      horizontal: { root: 'h-px w-full' },
      vertical: { root: 'w-px self-stretch' },
    },
  },
});

const styles = separator();

export type SeparatorProps = React.ComponentProps<typeof View> & {
  orientation?: 'horizontal' | 'vertical';
};

/**
 * A 1px rule in the border color, like `Separator` in @pickle-ui/react. Its
 * `separator` role reaches screen readers on the web; iOS and Android have no
 * separator trait, so they skip it like any non-focusable view.
 */
export function Separator({ className, orientation = 'horizontal', ...props }: SeparatorProps) {
  return <View className={styles.root({ className, orientation })} role="separator" {...props} />;
}
