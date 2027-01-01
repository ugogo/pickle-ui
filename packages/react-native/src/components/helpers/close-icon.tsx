import { View } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';

const closeIcon = tv({
  slots: {
    // Tabler's strokes at 16px: 12 of its 24 units on each axis, 2 thick, with round ends.
    bar: 'absolute h-[1.33px] w-[12.65px] rounded-full',
    base: 'size-4 items-center justify-center',
  },
  variants: {
    muted: {
      false: { bar: 'bg-foreground', base: 'opacity-80' },
      true: { bar: 'bg-muted-foreground' },
    },
  },
});

const styles = closeIcon();

/** The web's `IconX`, drawn with two bars: the package ships no icon set. */
export function CloseIcon({ muted = false }: { muted?: boolean }) {
  return (
    <View className={styles.base({ muted })}>
      <View className={cn(styles.bar({ muted }), 'rotate-45')} />
      <View className={cn(styles.bar({ muted }), '-rotate-45')} />
    </View>
  );
}
