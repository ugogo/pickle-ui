import { inputStyles } from '@pickle-ui/core/styles/input';
import { type TextInput } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';
import { field } from '../helpers/field';
import { FieldTextInput } from '../helpers/FieldTextInput';

const input = tv({
  extend: inputStyles,
  slots: {
    // `text-[14px]` sets the size without `text-sm`'s line height, which
    // pushes a single-line field's text off center on iOS.
    base: 'font-sans text-[14px]',
  },
  variants: {
    unstyled: {
      // A browser's input keeps a minimum width, which would push a trailing addon out.
      true: { base: 'text-foreground web:min-w-0 flex-1 outline-0' },
    },
  },
});

const styles = input();

export type InputProps = React.ComponentProps<typeof TextInput> & {
  /** Dims the field and stops editing, like the web's `disabled`. */
  disabled?: boolean;
  /** Marks the value as invalid, like the web's `aria-invalid`. */
  invalid?: boolean;
  /** Its height and padding. For another size, set a class, such as `w-20`. */
  size?: 'lg' | 'md' | 'sm';
  /** Renders the bare `TextInput`, without the border and background. */
  unstyled?: boolean;
};

/** A single-line text field, like the web `Input`. */
export function Input({
  className,
  disabled = false,
  editable = true,
  invalid = false,
  size = 'md',
  unstyled = false,
  ...props
}: InputProps) {
  const { focus, frame } = field({ disabled, invalid });

  return (
    <FieldTextInput
      accessibilityState={{ disabled }}
      className={cn(styles.base({ size, unstyled }), !unstyled && [frame(), focus()], className)}
      editable={editable && !disabled}
      placeholderTextColorClassName="accent-muted-foreground"
      unstyled={unstyled}
      {...props}
    />
  );
}
