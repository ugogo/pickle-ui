import { Text } from 'react-native';

import { tv } from '../../lib/tv';

const formLabel = tv({
  base: 'text-foreground font-sans text-sm font-medium',
});

export type FormLabelProps = React.ComponentProps<typeof Text>;

export function FormLabel({ className, ...props }: FormLabelProps) {
  return <Text className={formLabel({ className })} {...props} />;
}
