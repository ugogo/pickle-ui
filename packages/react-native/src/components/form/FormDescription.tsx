import { Text } from 'react-native';

import { tv } from '../../lib/tv';

const formDescription = tv({
  slots: {
    root: 'text-muted-foreground font-sans text-sm',
  },
});

const styles = formDescription();

export type FormDescriptionProps = React.ComponentProps<typeof Text>;

export function FormDescription({ className, ...props }: FormDescriptionProps) {
  return <Text className={styles.root({ className })} {...props} />;
}
