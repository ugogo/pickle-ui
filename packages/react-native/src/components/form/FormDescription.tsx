import { Text } from 'react-native';

import { tv } from '../../lib/tv';

const formDescription = tv({
  base: 'text-muted-foreground font-sans text-sm',
});

export type FormDescriptionProps = React.ComponentProps<typeof Text>;

export function FormDescription({ className, ...props }: FormDescriptionProps) {
  return <Text className={formDescription({ className })} {...props} />;
}
