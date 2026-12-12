import { type TextInput } from 'react-native';

import { cn } from '../../lib/cn';
import { InputFrame, InputFrameField } from '../_internal/InputFrame';

const sizeClasses = {
  lg: 'min-h-18 px-3',
  md: 'min-h-17.5 px-3',
  sm: 'min-h-16 px-2.5',
} as const;

export type TextareaProps = Omit<React.ComponentProps<typeof TextInput>, 'multiline'> & {
  /** Class overrides for the inner `TextInput`; `className` styles the control around it. */
  classNames?: { textarea?: string };
  /** Dims the field and stops editing, like the web's `disabled`. */
  disabled?: boolean;
  /** Marks the value as invalid, like the web's `aria-invalid`. */
  invalid?: boolean;
  size?: 'lg' | 'md' | 'sm';
};

/**
 * A multi-line text field that grows with its content from three lines, like
 * `Textarea` in @pickle-ui/react. Set a `min-h-*` class on
 * `classNames.textarea` to change the minimum.
 */
export function Textarea({
  className,
  classNames,
  disabled = false,
  invalid = false,
  size = 'md',
  ...props
}: TextareaProps) {
  return (
    <InputFrame className={className}>
      <InputFrameField
        className={cn(
          'text-foreground flex-1 py-2 font-sans text-sm outline-none',
          'web:field-sizing-content web:resize-none',
          sizeClasses[size],
          classNames?.textarea,
        )}
        disabled={disabled}
        invalid={invalid}
        multiline
        textAlignVertical="top"
        {...props}
      />
    </InputFrame>
  );
}
