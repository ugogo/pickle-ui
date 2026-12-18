import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform } from 'react-native';

let reduceMotion: boolean | undefined;

/**
 * An animated value that eases to `toValue` whenever it changes, like the web's `ease-out`
 * transitions, and starts there, so a value already set on mount doesn't animate. It jumps when
 * the system asks for less motion, as the web's `motion-reduce:transition-none` does.
 */
export function useAnimatedTo({
  delay = 0,
  duration,
  toValue,
}: {
  /** Milliseconds to wait before easing. */
  delay?: number;
  /** Milliseconds the easing takes. */
  duration: number;
  toValue: number;
}) {
  // `useAnimatedValue` would do, but react-native-web doesn't export it.
  const [value] = useState(() => new Animated.Value(toValue));
  const target = useRef(toValue);

  useEffect(() => {
    // Read on mount too: the first answer comes late, and the first animation needs it.
    const instant = prefersReducedMotion();
    if (target.current === toValue) return;
    target.current = toValue;
    const animation = Animated.timing(value, {
      delay: instant ? 0 : delay,
      duration: instant ? 0 : duration,
      easing: Easing.out(Easing.cubic),
      toValue,
      // react-native-web has no native driver and warns when asked for it.
      useNativeDriver: Platform.OS !== 'web',
    });
    animation.start();
    return () => animation.stop();
  }, [delay, duration, toValue, value]);

  return value;
}

/** The web overlays' `ease-[cubic-bezier(0.23,1,0.32,1)]`. */
export const overlayEasing = Easing.bezier(0.23, 1, 0.32, 1);

/** Whether the system asks for less motion: read on first use, then kept current. */
export function prefersReducedMotion() {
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

/**
 * Keeps a dialog mounted while it animates out, like Base UI's ending style. `progress` eases to 1
 * when `open` turns on and to 0 when it turns off; `present` stays true until it reaches 0. An
 * overlay open on its first render starts at 1, so it doesn't animate.
 */
export function usePresence(open: boolean, { enter, exit }: { enter: number; exit: number }) {
  const [progress] = useState(() => new Animated.Value(open ? 1 : 0));
  const [present, setPresent] = useState(open);
  const target = useRef(open);
  if (open && !present) setPresent(true);

  useEffect(() => {
    if (target.current === open) return;
    target.current = open;
    const animation = Animated.timing(progress, {
      duration: prefersReducedMotion() ? 0 : open ? enter : exit,
      easing: overlayEasing,
      toValue: open ? 1 : 0,
      useNativeDriver: Platform.OS !== 'web',
    });
    animation.start(({ finished }) => {
      if (finished && !open) setPresent(false);
    });
    return () => animation.stop();
  }, [enter, exit, open, progress]);

  return { present: open || present, progress };
}
