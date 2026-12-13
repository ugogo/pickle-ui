import { Text } from 'react-native';

import { tv } from '../../lib/tv';

const formError = tv({
  slots: {
    base: 'text-destructive font-sans text-sm',
  },
});

const styles = formError();

export type FormErrorProps = React.ComponentProps<typeof Text>;

/** Announced by screen readers when it appears, like the web's live error. */
export function FormError({ className, ...props }: FormErrorProps) {
  return (
    <Text
      accessibilityLiveRegion="polite"
      className={styles.base({ className })}
      role="alert"
      {...props}
    />
  );
}
