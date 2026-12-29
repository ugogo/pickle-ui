import { textareaStyles } from '@pickle-ui/core/styles/textarea';
import { type TextInput } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';
import { field } from '../helpers/field';
import { FieldTextInput } from '../helpers/FieldTextInput';

const textarea = tv({
  extend: textareaStyles,
  slots: {
    base: ['font-sans text-sm', 'web:field-sizing-content web:resize-none'],
  },
  variants: {
    unstyled: {
      true: { base: 'text-foreground outline-0' },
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
  /** Renders the bare `TextInput`, without the border and background. */
  unstyled?: boolean;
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
  unstyled = false,
  ...props
}: TextareaProps) {
  const { focus, frame } = field({ disabled, invalid });

  return (
    <FieldTextInput
      accessibilityState={{ disabled }}
      className={cn(styles.base({ size, unstyled }), !unstyled && [frame(), focus()], className)}
      editable={editable && !disabled}
      multiline
      placeholderTextColorClassName="accent-muted-foreground"
      textAlignVertical="top"
      unstyled={unstyled}
      {...props}
    />
  );
}
