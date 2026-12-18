import { useRootContext } from '@rn-primitives/dialog';
import { Animated, View, type ViewProps } from 'react-native';

import { dialog } from './dialog';
import { usePresence, useScaleEnter } from './motion';

const styles = dialog();

// A `View` whose style takes animated values, with `className`.
const AnimatedView = Animated.createAnimatedComponent(View);

/** The dimmed backdrop, which fades with the dialog. Presses reach the overlay under it. */
export function DialogBackdrop({ progress }: { progress: Animated.Value }) {
  return (
    <AnimatedView
      className={styles.backdrop()}
      style={{ opacity: progress, pointerEvents: 'none' }}
    />
  );
}

/** The popup's surface, which fades and grows from `--scale-enter`. */
export function DialogPopup({
  progress,
  style,
  ...props
}: ViewProps & { progress: Animated.Value }) {
  const from = useScaleEnter();
  const scale = progress.interpolate({ inputRange: [0, 1], outputRange: [from, 1] });

  return <AnimatedView style={[{ opacity: progress, transform: [{ scale }] }, style]} {...props} />;
}

/**
 * The dialog's motion, as `styles/dialog.ts` on the web: `--duration-long` in, `--duration-normal`
 * out. `forceMount` keeps its parts mounted while it animates out.
 */
export function useDialogMotion() {
  const { open } = useRootContext();
  const { present, progress } = usePresence(open, { enter: 'long', exit: 'normal' });

  return { forceMount: present ? (true as const) : undefined, open, progress };
}
