import { type ReactNode, useState } from 'react';
import { Animated, Platform, View } from 'react-native';

import { tv } from '../../lib/tv';
import { prefersReducedMotion, usePresence } from '../helpers/motion';
import { FormError } from './form-error';

const formErrorRegion = tv({
  slots: {
    // The field's gap moves into the region, so it opens and closes with the message.
    base: '-mt-2',
    content: 'pt-2',
  },
});

const styles = formErrorRegion();

const AnimatedView = Animated.createAnimatedComponent(View);

// Hidden, React Native measures the message within the closed region, at 0.
// Not a class: Uniwind turns `overflow-scroll` into styles React Native ignores.
const overflow = Platform.OS === 'web' ? 'hidden' : 'scroll';

/**
 * The error of a `Form.Field`. As on the web, its space opens, then the text fades in; leaving, the
 * text fades before the space closes.
 */
export function FormErrorRegion({ message }: { message: ReactNode }) {
  const hasError = Boolean(message);
  // The last message, kept so it can fade out after the error clears.
  const [lastError, setLastError] = useState(message);
  const { present, progress } = usePresence(hasError, {
    animatesLayout: true,
    enter: 'long',
    exit: 'normal',
  });
  // An error there from the start takes its space at once.
  const [height, setHeight] = useState<'auto' | number>(hasError ? 'auto' : 0);

  if (hasError && message !== lastError) setLastError(message);

  if (!present) return null;

  const isInstant = height === 'auto' || prefersReducedMotion();

  return (
    <AnimatedView
      className={styles.base()}
      style={{
        height: isInstant
          ? 'auto'
          : progress.interpolate({ inputRange: [0, 1], outputRange: [0, height] }),
        opacity: progress.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 0, 1] }),
        overflow,
      }}
    >
      <View
        className={styles.content()}
        onLayout={(event) => setHeight(event.nativeEvent.layout.height)}
      >
        <FormError>{lastError}</FormError>
      </View>
    </AnimatedView>
  );
}
