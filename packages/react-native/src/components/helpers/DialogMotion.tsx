import { useRootContext } from '@rn-primitives/dialog';
import { use } from 'react';
import { Animated, View, type ViewProps } from 'react-native';

import { dialog } from './dialog';
import { usePresence, useScaleEnter } from './motion';
import { OpenStateContext } from './open';

const styles = dialog();

// Where a popover's or menu's popup grows from: the side of its trigger.
const ORIGINS = { bottom: 'top', left: 'right', right: 'left', top: 'bottom' } as const;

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

/**
 * The popup's surface, which fades and grows from `--scale-enter`: from its center, or from the
 * trigger on `side` for a popover or menu.
 */
export function DialogPopup({
  progress,
  side,
  style,
  ...props
}: ViewProps & { progress: Animated.Value; side?: keyof typeof ORIGINS }) {
  const from = useScaleEnter();
  const scale = progress.interpolate({ inputRange: [0, 1], outputRange: [from, 1] });
  const transformOrigin = side ? ORIGINS[side] : undefined;

  return (
    <AnimatedView
      style={[{ opacity: progress, transform: [{ scale }], transformOrigin }, style]}
      {...props}
    />
  );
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

/**
 * The progress of a popover's or menu's popup, for `DialogPopup`: it eases in over
 * `--duration-normal` when the overlay opens. Call it in the part that stays mounted: on close,
 * `@rn-primitives` unmounts the portal at once, so only the enter shows.
 */
export function usePopupProgress(): Animated.Value {
  const isOpen = use(OpenStateContext)?.open ?? false;

  return usePresence(isOpen, { enter: 'normal', exit: 'short' }).progress;
}
