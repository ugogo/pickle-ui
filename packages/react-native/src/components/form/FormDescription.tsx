import { Text } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';

const formDescription = tv({
  slots: {
    base: 'text-muted-foreground font-sans text-sm',
  },
});

const styles = formDescription();

export type FormDescriptionProps = React.ComponentProps<typeof Text>;

export function FormDescription({ className, ...props }: FormDescriptionProps) {
  return <Text className={cn(styles.base(), className)} {...props} />;
}
