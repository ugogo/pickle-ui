import { createContext, use, useLayoutEffect, useMemo, useState } from 'react';
import { TextInput, View } from 'react-native';

import { cn } from '../../lib/cn';

type FieldState = 'disabled' | 'invalid';

type InputFrameContextValue = {
  /** Counts a field in `state` until the returned function runs. */
  addField: (state: FieldState) => () => void;
  setFocused: (focused: boolean) => void;
};

const InputFrameContext = createContext<InputFrameContextValue | null>(null);

export type InputFrameFieldProps = React.ComponentProps<typeof TextInput> & {
  /** Dims the frame and stops editing, like the web's `disabled`. */
  disabled?: boolean;
  /** Marks the frame as invalid, like the web's `aria-invalid`. */
  invalid?: boolean;
};

export type InputFrameProps = React.ComponentProps<typeof View>;

/**
 * The border, background and focus ring the web's `Input`, `Textarea` and
 * `InputGroup` draw around their field. React Native has no `ring`, so a
 * 3pt outline sits outside the border while the field has focus. The
 * `InputFrameField` inside it, at any depth, sets its state.
 */
export function InputFrame({ children, className, ...props }: InputFrameProps) {
  // A group may hold several fields: one in a state is enough to show it.
  const [fields, setFields] = useState({ disabled: 0, invalid: 0 });
  const [focused, setFocused] = useState(false);
  const disabled = fields.disabled > 0;
  const invalid = fields.invalid > 0;

  const context = useMemo(() => {
    const count = (state: FieldState, by: number) =>
      setFields((current) => ({ ...current, [state]: current[state] + by }));

    return {
      addField: (state: FieldState) => {
        count(state, 1);

        return () => count(state, -1);
      },
      setFocused,
    };
  }, []);

  return (
    <InputFrameContext value={context}>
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
    </InputFrameContext>
  );
}

/**
 * The `TextInput` of a field. It reports its focus, `disabled` and `invalid`
 * to the `InputFrame` around it, and renders alone without one.
 */
export function InputFrameField({
  disabled = false,
  editable = true,
  invalid = false,
  onBlur,
  onFocus,
  ...props
}: InputFrameFieldProps) {
  const frame = use(InputFrameContext);

  // Layout effects, so the frame never paints without its field's state.
  useLayoutEffect(() => (disabled ? frame?.addField('disabled') : undefined), [disabled, frame]);
  useLayoutEffect(() => (invalid ? frame?.addField('invalid') : undefined), [frame, invalid]);

  return (
    <TextInput
      accessibilityState={{ disabled }}
      editable={editable && !disabled}
      onBlur={(event) => {
        frame?.setFocused(false);
        onBlur?.(event);
      }}
      onFocus={(event) => {
        frame?.setFocused(true);
        onFocus?.(event);
      }}
      placeholderTextColorClassName="accent-muted-foreground/72"
      {...props}
    />
  );
}
