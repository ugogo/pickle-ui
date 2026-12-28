import { formStyles } from '@pickle-ui/core/styles/form';
import { Text } from 'react-native';

import { tv } from '../../lib/tv';

const formDescription = tv({
  extend: formStyles,
  slots: {
    description: 'font-sans',
  },
});

const styles = formDescription();

export type FormDescriptionProps = React.ComponentProps<typeof Text>;

export function FormDescription({ className, ...props }: FormDescriptionProps) {
  return <Text className={styles.description({ className })} {...props} />;
}
