import { View } from 'react-native';

import { tv } from '../../lib/tv';

const closeIcon = tv({
  slots: {
    base: 'size-4 items-center justify-center opacity-80',
    fall: 'bg-foreground absolute h-[1.5px] w-4 -rotate-45 rounded-full',
    rise: 'bg-foreground absolute h-[1.5px] w-4 rotate-45 rounded-full',
  },
});

const styles = closeIcon();

/** The web's `IconX`, drawn with two bars: the package ships no icon set. */
export function CloseIcon() {
  return (
    <View className={styles.base()}>
      <View className={styles.rise()} />
      <View className={styles.fall()} />
    </View>
  );
}
