import { TextInput } from 'react-native';

import { tv } from '../../lib/tv';
import { field } from '../helpers/field';

const textarea = tv({
  slots: {
    root: ['text-foreground py-2 font-sans text-sm', 'web:field-sizing-content web:resize-none'],
  },
  variants: {
    size: {
      lg: { root: 'min-h-18.5 px-3' },
      md: { root: 'min-h-18 px-3' },
      sm: { root: 'min-h-16.5 px-2.5' },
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
 * A multi-line text field that grows with its content from three lines, like
 * `Textarea` in @pickle-ui/react. Set a `min-h-*` class to change the minimum.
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
      className={styles.root({ className: [frame(), focus(), className], size })}
      editable={editable && !disabled}
      multiline
      placeholderTextColorClassName="accent-muted-foreground/72"
      textAlignVertical="top"
      {...props}
    />
  );
}
