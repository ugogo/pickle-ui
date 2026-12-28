import { formStyles } from '@pickle-ui/core/styles/form';
import { Text } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';

const formLabel = tv({
  extend: formStyles,
  slots: {
    label: 'text-foreground font-sans',
  },
});

const styles = formLabel();

export type FormLabelProps = React.ComponentProps<typeof Text>;

export function FormLabel({ className, ...props }: FormLabelProps) {
  return <Text className={cn(styles.label(), className)} {...props} />;
}
