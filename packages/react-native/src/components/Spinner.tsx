import { useEffect, useState } from 'react';
import { Animated, Easing, Platform, View } from 'react-native';
import { useResolveClassNames } from 'uniwind';

import { cn } from '../lib/cn';
import { tv } from '../lib/tv';

const spinner = tv({
  slots: {
    base: 'text-foreground size-6 items-center justify-center',
    // The outer edge of the web's icon: 20px in a box of 24.
    ring: 'size-5/6 rounded-full',
  },
});

const styles = spinner();

export type SpinnerProps = Omit<React.ComponentProps<typeof View>, 'children'> & {
  /** Hides the spinner from screen readers, when visible text already says what is loading. */
  'aria-hidden'?: boolean;
};

/** Shows that something is loading. Size it with `size-*` and color it with `text-*`. */
export function Spinner({
  accessibilityLabel = 'Loading',
  'aria-hidden': ariaHidden = false,
  className,
  style,
  ...props
}: SpinnerProps) {
  const [turn] = useState(() => new Animated.Value(0));
  const box = cn(styles.base(), className);
  // React Native has no `currentColor`: the ring reads the `text-*` color, and
  // its stroke follows the box like the icon's (2px at 24px).
  const { color, width } = useResolveClassNames(box);
  // A number on native, `24px` in a browser.
  const strokeWidth = Number.parseFloat(String(width)) / 12 || 2;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(turn, {
        // A turn in 0.6s, as on the web.
        duration: 600,
        easing: Easing.linear,
        toValue: 1,
        // react-native-web has no native driver and warns when asked for it.
        useNativeDriver: Platform.OS !== 'web',
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [turn]);

  const rotate = turn.interpolate({
    inputRange: [0, 1],
    // Starts with the gap at the top right, as the web's icon.
    outputRange: ['45deg', '405deg'],
  });

  return (
    <Animated.View
      accessibilityLabel={ariaHidden ? undefined : accessibilityLabel}
      accessibilityRole={ariaHidden ? undefined : 'progressbar'}
      accessible={!ariaHidden}
      aria-hidden={ariaHidden}
      className={box}
      style={[style, { transform: [{ rotate }] }]}
      {...props}
    >
      <View
        className={styles.ring()}
        style={{
          borderColor: color,
          borderTopColor: 'transparent',
          borderWidth: strokeWidth,
        }}
      />
    </Animated.View>
  );
}
