import { useState } from 'react';
import { Animated, TextInput } from 'react-native';

import { useFocusOutline } from './use-focus-outline';

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

/** The `TextInput` of `Input` and `Textarea`, whose focus outline grows in. */
export function FieldTextInput({
  onBlur,
  onFocus,
  style,
  unstyled = false,
  ...props
}: React.ComponentProps<typeof TextInput> & {
  /** Draws no outline: the frame around it does. */
  unstyled?: boolean;
}) {
  const [isFocused, setFocused] = useState(false);
  const outline = useFocusOutline(isFocused && !unstyled);

  return (
    <AnimatedTextInput
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      style={[outline, style]}
      {...props}
    />
  );
}
