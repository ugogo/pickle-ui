import { useRootContext } from '@rn-primitives/dialog';
import { Animated, View, type ViewProps } from 'react-native';

import { dialog } from './dialog';
import { usePresence } from './motion';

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

/** The popup's surface, which fades and scales from 95%. */
export function DialogPopup({
  progress,
  style,
  ...props
}: ViewProps & { progress: Animated.Value }) {
  const scale = progress.interpolate({ inputRange: [0, 1], outputRange: [0.95, 1] });

  return <AnimatedView style={[{ opacity: progress, transform: [{ scale }] }, style]} {...props} />;
}

/**
 * The dialog's motion, as `styles/dialog.ts` on the web: 200ms in, 150ms out. `forceMount` keeps
 * its parts mounted while it animates out.
 */
export function useDialogMotion() {
  const { open } = useRootContext();
  const { present, progress } = usePresence(open, { enter: 200, exit: 150 });

  return { forceMount: present ? (true as const) : undefined, open, progress };
}
