import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform } from 'react-native';
import { useCSSVariable } from 'uniwind';

let isMotionReduced: boolean | undefined;

/** A duration of `packages/core/motion.css`: `--duration-short`, `-normal` or `-long`. */
export type Duration = 'long' | 'normal' | 'short';

/**
 * `--ease-out-strong` of `packages/core/motion.css`. Uniwind can't read a `cubic-bezier()` at
 * runtime, so its points live here too; `presence.test.tsx` checks they match.
 */
export const EASE_OUT_STRONG = [0.23, 1, 0.32, 1] as const;
export const easeOutStrong = Easing.bezier(...EASE_OUT_STRONG);

/** `150ms` or `0.15s` in milliseconds; a missing token jumps rather than guess a value. */
export function milliseconds(value: number | string | undefined) {
  if (typeof value === 'number') return value;
  const match = /^([\d.]+)(m?s)$/.exec(value?.trim() ?? '');
  if (!match) return 0;
  return Number(match[1]) * (match[2] === 's' ? 1000 : 1);
}

/** Whether the system asks for less motion: read on first use, then kept current. */
export function prefersReducedMotion() {
  if (isMotionReduced === undefined) {
    isMotionReduced = false;
    void AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      isMotionReduced = enabled;
    });
    AccessibilityInfo.addEventListener('reduceMotionChanged', (enabled) => {
      isMotionReduced = enabled;
    });
  }
  return isMotionReduced;
}

/**
 * An animated value that eases to `toValue` whenever it changes, like the web's `ease-out-strong`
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
  /** How long the easing takes; `0` jumps. */
  duration: 0 | Duration;
  toValue: number;
}) {
  const durations = useDurations();
  const durationMs = duration === 0 ? 0 : durations[duration];
  // `useAnimatedValue` would do, but react-native-web doesn't export it.
  const [value] = useState(() => new Animated.Value(toValue));
  const target = useRef(toValue);

  useEffect(() => {
    // Read on mount too: the first answer comes late, and the first animation needs it.
    const isInstant = prefersReducedMotion();
    if (target.current === toValue) return;
    target.current = toValue;
    const animation = Animated.timing(value, {
      delay: isInstant ? 0 : delay,
      duration: isInstant ? 0 : durationMs,
      easing: easeOutStrong,
      toValue,
      // react-native-web has no native driver and warns when asked for it.
      useNativeDriver: Platform.OS !== 'web',
    });
    animation.start();
    return () => animation.stop();
  }, [delay, durationMs, toValue, value]);

  return value;
}

/** The durations of the motion tokens, in milliseconds. */
export function useDurations(): Record<Duration, number> {
  const [short, normal, long] = useCSSVariable([
    '--duration-short',
    '--duration-normal',
    '--duration-long',
  ]);
  return { long: milliseconds(long), normal: milliseconds(normal), short: milliseconds(short) };
}

/**
 * Keeps a dialog mounted while it animates out, like Base UI's ending style. `progress` eases to 1
 * when `open` turns on and to 0 when it turns off; `present` stays true until it reaches 0. An
 * overlay open on its first render starts at 1, so it doesn't animate.
 */
export function usePresence(
  open: boolean,
  {
    animatesLayout = false,
    enter,
    exit,
  }: {
    /** Set when `progress` drives a height, which the native driver can't animate. */
    animatesLayout?: boolean;
    enter: Duration;
    exit: Duration;
  },
) {
  const durations = useDurations();
  const enterMs = durations[enter];
  const exitMs = durations[exit];
  const [progress] = useState(() => new Animated.Value(open ? 1 : 0));
  const [isPresent, setPresent] = useState(open);
  const target = useRef(open);
  if (open && !isPresent) setPresent(true);

  useEffect(() => {
    // Read on mount, as in `useAnimatedTo`: the popup reads it as it opens.
    prefersReducedMotion();
    if (target.current === open) return;
    target.current = open;
    const animation = Animated.timing(progress, {
      duration: open ? enterMs : exitMs,
      easing: easeOutStrong,
      toValue: open ? 1 : 0,
      useNativeDriver: Platform.OS !== 'web' && !animatesLayout,
    });
    animation.start(({ finished }) => {
      if (finished && !open) setPresent(false);
    });
    return () => animation.stop();
  }, [animatesLayout, enterMs, exitMs, open, progress]);

  return { present: isPresent, progress };
}

/** `--scale-enter`: where a dialog or popup grows from, and shrinks back to. */
export function useScaleEnter() {
  const value = Number(useCSSVariable('--scale-enter'));
  // Less motion keeps the fade and drops the scale, as the web's `motion-safe:`.
  if (prefersReducedMotion()) return 1;
  // Missing, it doesn't scale.
  return value > 0 ? value : 1;
}
