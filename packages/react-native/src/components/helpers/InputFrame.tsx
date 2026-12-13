import { useState } from 'react';
import { View } from 'react-native';

import { cn } from '../../lib/cn';

export type InputFrameProps = React.ComponentProps<typeof View> & {
  disabled?: boolean;
  invalid?: boolean;
};

/**
 * The border, background and focus ring the web's `Input`, `Textarea` and
 * `InputGroup` draw around their field. React Native has no `ring`, so a
 * 3pt outline sits outside the border while the field has focus. The frame
 * hears that focus itself, since React Native's focus events bubble.
 */
export function InputFrame({
  children,
  className,
  disabled,
  invalid,
  onBlur,
  onFocus,
  ...props
}: InputFrameProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View
      className={cn(
        'border-input bg-background w-full flex-row rounded-lg border shadow-xs',
        'shadow-black/5',
        'dark:bg-input/32',
        invalid && 'border-destructive/36',
        focused && (invalid ? 'border-destructive/64' : 'border-ring'),
        (disabled || focused || invalid) && 'shadow-none',
        disabled && 'opacity-64',
        className,
      )}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      {...props}
    >
      {children}
      {focused ? (
        <View
          className={cn(
            'absolute -inset-1 rounded-[calc(var(--radius)+3px)] border-[3px]',
            invalid ? 'border-destructive/16 dark:border-destructive/24' : 'border-ring/24',
          )}
          pointerEvents="none"
        />
      ) : null}
    </View>
  );
}
