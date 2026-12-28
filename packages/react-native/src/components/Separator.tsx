import { View } from 'react-native';

import { cn } from '../lib/cn';
import { tv } from '../lib/tv';

const separator = tv({
  slots: {
    base: 'bg-border shrink-0',
  },
  variants: {
    orientation: {
      horizontal: { base: 'h-px w-full' },
      vertical: { base: 'w-px self-stretch' },
    },
  },
});

const styles = separator();

export type SeparatorProps = React.ComponentProps<typeof View> & {
  orientation?: 'horizontal' | 'vertical';
};

/**
 * A 1px rule in the border color, like the web `Separator`. Its
 * `separator` role reaches screen readers on the web; iOS and Android have no
 * separator trait, so they skip it like any non-focusable view.
 */
export function Separator({ className, orientation = 'horizontal', ...props }: SeparatorProps) {
  return (
    <View className={cn(styles.base({ orientation }), className)} role="separator" {...props} />
  );
}
