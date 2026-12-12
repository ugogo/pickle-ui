import { useMemo } from 'react';
import { Animated } from 'react-native';

import { useAnimatedTo } from './motion';

/**
 * Scales and fades its children in when `visible` turns on and out when it turns off, like the web
 * indicators' starting and ending styles. A wrapper, so the animated transform never replaces a
 * child's own.
 */
export function Pop({ children, visible }: { children: React.ReactNode; visible: boolean }) {
  const progress = useAnimatedTo({ duration: 100, toValue: visible ? 1 : 0 });
  const scale = useMemo(
    () => progress.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1] }),
    [progress],
  );

  return (
    <Animated.View style={{ opacity: progress, transform: [{ scale }] }}>{children}</Animated.View>
  );
}
