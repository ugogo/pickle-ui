import { useEffect, useState } from 'react';
import { Animated, Platform, View, type ViewProps } from 'react-native';

import { easeOutStrong, useDurations, useScaleEnter } from './motion';

// A `View` whose style takes animated values, with `className`.
const AnimatedView = Animated.createAnimatedComponent(View);

const ORIGINS = { bottom: 'top', left: 'right', right: 'left', top: 'bottom' } as const;

export type AppearProps = ViewProps & {
  /** Whether to animate in on mount: not when the overlay rendered open from the start. */
  animate: boolean;
  /** The side the popup opened on, so it grows from its trigger. */
  side: keyof typeof ORIGINS;
};

/**
 * A popup's surface, which fades and grows from `--scale-enter` over `--duration-normal` when it
 * mounts, as the web popups' starting style. `@rn-primitives` unmounts a popover as soon as it
 * closes, so it has no ending style.
 */
export function Appear({ animate, side, style, ...props }: AppearProps) {
  const { normal } = useDurations();
  const from = useScaleEnter();
  const [progress] = useState(() => new Animated.Value(animate ? 0 : 1));

  useEffect(() => {
    const animation = Animated.timing(progress, {
      duration: normal,
      easing: easeOutStrong,
      toValue: 1,
      useNativeDriver: Platform.OS !== 'web',
    });
    animation.start();
    return () => animation.stop();
  }, [normal, progress]);

  const scale = progress.interpolate({ inputRange: [0, 1], outputRange: [from, 1] });

  return (
    <AnimatedView
      style={[{ opacity: progress, transform: [{ scale }], transformOrigin: ORIGINS[side] }, style]}
      {...props}
    />
  );
}

/**
 * Whether a popup mounting now animates in: not while the overlay is still in the open it rendered
 * with, which `Review` and tests draw.
 */
export function useAnimateIn(open: boolean) {
  const [initial, setInitial] = useState(open);
  if (initial && !open) setInitial(false);
  return !initial;
}
