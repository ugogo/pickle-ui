import { TextInput } from 'react-native';

import { tv } from '../../lib/tv';
import { field } from '../helpers/field';

// Same heights as `Button` for the same size, so they line up side by side,
// and the web's paddings.
const input = tv({
  slots: {
    // `text-[14px]` sets the size without `text-sm`'s line height, which
    // pushes a single-line field's text off center on iOS.
    base: 'text-foreground font-sans text-[14px]',
  },
  variants: {
    size: {
      lg: { base: 'h-9 px-3.5' },
      md: { base: 'h-8 px-3' },
      sm: { base: 'h-7 px-2.5' },
    },
    unstyled: {
      // A browser's input keeps a minimum width, which would push a trailing addon out.
      true: { base: 'web:min-w-0 flex-1 outline-0' },
    },
  },
});

const styles = input();

export type InputProps = React.ComponentProps<typeof TextInput> & {
  /** Dims the field and stops editing, like the web's `disabled`. */
  disabled?: boolean;
  /** Marks the value as invalid, like the web's `aria-invalid`. */
  invalid?: boolean;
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
    <TextInput
      accessibilityState={{ disabled }}
      className={styles.base({
        className: [!unstyled && [frame(), focus()], className],
        size,
        unstyled,
      })}
      editable={editable && !disabled}
      placeholderTextColorClassName="accent-muted-foreground/72"
      {...props}
    />
  );
}
