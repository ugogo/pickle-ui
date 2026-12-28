import { TextInput } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';
import { field } from '../helpers/field';

const textarea = tv({
  slots: {
    base: ['text-foreground py-2 font-sans text-sm', 'web:field-sizing-content web:resize-none'],
  },
  variants: {
    size: {
      lg: { base: 'min-h-18.5 px-3.5' },
      md: { base: 'min-h-18 px-3' },
      sm: { base: 'min-h-16.5 px-2.5' },
    },
  },
});

const styles = textarea();

export type TextareaProps = Omit<React.ComponentProps<typeof TextInput>, 'multiline'> & {
  /** Dims the field and stops editing, like the web's `disabled`. */
  disabled?: boolean;
  /** Marks the value as invalid, like the web's `aria-invalid`. */
  invalid?: boolean;
  size?: 'lg' | 'md' | 'sm';
};

/**
 * A multi-line text field that starts between two and three lines tall and grows with its
 * content, like the web `Textarea`. Set a `min-h-*` class to change the minimum.
 */
export function Textarea({
  className,
  disabled = false,
  editable = true,
  invalid = false,
  size = 'md',
  ...props
}: TextareaProps) {
  const { focus, frame } = field({ disabled, invalid });

  return (
    <TextInput
      accessibilityState={{ disabled }}
      className={cn(styles.base({ size }), frame(), focus(), className)}
      editable={editable && !disabled}
      multiline
      placeholderTextColorClassName="accent-muted-foreground/72"
      textAlignVertical="top"
      {...props}
    />
  );
}
