import { formStyles } from '@pickle-ui/core/styles/form';
import { use } from 'react';
import { Text } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';
import { FormFieldContext } from './Form.context';

const formLabel = tv({
  extend: formStyles,
  slots: {
    label: 'text-foreground font-sans',
  },
  variants: {
    disabled: {
      true: { label: 'opacity-disabled' },
    },
  },
});

const styles = formLabel();

export type FormLabelProps = React.ComponentProps<typeof Text>;

/** The label of a field: it fades with the field's controls. */
export function FormFieldLabel({ className, ...props }: FormLabelProps) {
  const field = use(FormFieldContext);

  return (
    <FormLabel className={cn(styles.label({ disabled: field?.disabled }), className)} {...props} />
  );
}

/** The label of a `Checkbox` or a radio too, whose row fades it. */
export function FormLabel({ className, ...props }: FormLabelProps) {
  return <Text className={cn(styles.label(), className)} {...props} />;
}
