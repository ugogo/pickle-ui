import { formStyles } from '@pickle-ui/core/styles/form';
import { Children, useEffect } from 'react';
import { AccessibilityInfo, Platform, Text } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';

const formError = tv({
  extend: formStyles,
  slots: {
    error: 'font-sans',
  },
});

const styles = formError();

export type FormErrorProps = React.ComponentProps<typeof Text>;

/** Announced by screen readers when it appears. VoiceOver reads its strings, not its elements. */
export function FormError({ className, ...props }: FormErrorProps) {
  const message = Children.toArray(props.children)
    .filter((child) => typeof child === 'string' || typeof child === 'number')
    .join('');

  // React Native's live regions are Android only. Queued, so several errors are all read.
  useEffect(() => {
    if (Platform.OS === 'ios' && message) {
      AccessibilityInfo.announceForAccessibilityWithOptions(message, { queue: true });
    }
  }, [message]);

  return (
    <Text
      accessibilityLiveRegion="polite"
      className={cn(styles.error(), className)}
      role="alert"
      {...props}
    />
  );
}
