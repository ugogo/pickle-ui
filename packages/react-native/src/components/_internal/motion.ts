import { AccessibilityInfo, Animated, Easing, Platform } from 'react-native';

let reduceMotion: boolean | undefined;

/**
 * Eases `value` to `toValue`, like the web's `ease-out` transitions, and jumps there when the
 * system asks for less motion, as the web's `motion-reduce:transition-none` does.
 */
export function animateTo(value: Animated.Value, toValue: number, duration: number, delay = 0) {
  const instant = prefersReducedMotion();
  return Animated.timing(value, {
    delay: instant ? 0 : delay,
    duration: instant ? 0 : duration,
    easing: Easing.out(Easing.cubic),
    toValue,
    // react-native-web has no native driver and warns when asked for it.
    useNativeDriver: Platform.OS !== 'web',
  });
}

/** Whether the system asks for less motion: read on first use, then kept current. */
function prefersReducedMotion() {
  if (reduceMotion === undefined) {
    reduceMotion = false;
    void AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      reduceMotion = enabled;
    });
    AccessibilityInfo.addEventListener('reduceMotionChanged', (enabled) => {
      reduceMotion = enabled;
    });
  }
  return reduceMotion;
}
