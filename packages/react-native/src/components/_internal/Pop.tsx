import { useEffect, useState } from 'react';
import { Animated } from 'react-native';

import { animateTo } from './motion';

/**
 * Scales and fades its children in when `visible` turns on and out when it turns off, like the web
 * indicators' `data-starting-style` and `data-ending-style`. It starts where `visible` starts, so
 * a value already selected on mount doesn't animate. A wrapper, so the animated transform never
 * replaces a child's own.
 */
export function Pop({ children, visible }: { children: React.ReactNode; visible: boolean }) {
  const [progress] = useState(() => new Animated.Value(visible ? 1 : 0));

  useEffect(() => {
    const animation = animateTo(progress, visible ? 1 : 0, 100);
    animation.start();
    return () => animation.stop();
  }, [progress, visible]);

  const scale = progress.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1] });

  return (
    <Animated.View style={{ opacity: progress, transform: [{ scale }] }}>{children}</Animated.View>
  );
}
