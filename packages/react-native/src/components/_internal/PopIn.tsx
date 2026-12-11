import { useEffect, useState } from 'react';
import { Animated, Easing, Platform } from 'react-native';

/**
 * Scales and fades its children in when it mounts, like the web indicators' `data-starting-style`.
 * A wrapper, so the animated transform never replaces a child's own (the check's `rotate-45`).
 */
export function PopIn({ children }: { children: React.ReactNode }) {
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.timing(progress, {
      duration: 100,
      easing: Easing.out(Easing.cubic),
      toValue: 1,
      // react-native-web has no native driver and warns when asked for it.
      useNativeDriver: Platform.OS !== 'web',
    });
    animation.start();
    return () => animation.stop();
  }, [progress]);

  const scale = progress.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1] });

  return (
    <Animated.View style={{ opacity: progress, transform: [{ scale }] }}>{children}</Animated.View>
  );
}
