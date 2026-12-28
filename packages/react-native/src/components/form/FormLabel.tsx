import { Text } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';

const formLabel = tv({
  slots: {
    base: 'text-foreground font-sans text-sm font-medium',
  },
});

const styles = formLabel();

export type FormLabelProps = React.ComponentProps<typeof Text>;

export function FormLabel({ className, ...props }: FormLabelProps) {
  return <Text className={cn(styles.base(), className)} {...props} />;
}
