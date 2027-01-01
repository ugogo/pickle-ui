import { useEffect, useState } from 'react';
import { Animated } from 'react-native';

import { easeOutStrong, prefersReducedMotion, useDurations } from './motion';

/** The width of the `outline-2` in `field`. */
const OUTLINE_WIDTH = 2;

/**
 * Grows a field's focus outline in over `--duration-normal`, like the web's `focus-outline`. Only
 * the entrance: the outline leaves at once, so it never trails the focus.
 */
export function useFocusOutline(isFocused: boolean) {
  const { normal } = useDurations();
  const [outlineWidth] = useState(() => new Animated.Value(0));
  const isAnimated = !prefersReducedMotion();

  useEffect(() => {
    if (!isFocused) return;

    const animation = Animated.timing(outlineWidth, {
      duration: normal,
      easing: easeOutStrong,
      toValue: OUTLINE_WIDTH,
      // The native driver has no `outlineWidth`.
      useNativeDriver: false,
    });

    animation.start();

    return () => {
      animation.stop();
      outlineWidth.setValue(0);
    };
  }, [isFocused, normal, outlineWidth]);

  return isFocused && isAnimated ? { outlineWidth } : undefined;
}
