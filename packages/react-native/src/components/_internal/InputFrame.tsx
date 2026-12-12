import { createContext, use, useLayoutEffect, useMemo, useState } from 'react';
import { TextInput, View } from 'react-native';

import { cn } from '../../lib/cn';

type FieldState = { disabled: boolean; invalid: boolean };

type InputFrameContextValue = {
  /** Shows a field's state on the frame until the returned function runs. */
  addField: (field: FieldState) => () => void;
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
  const [fields, setFields] = useState<FieldState[]>([]);
  const [focused, setFocused] = useState(false);
  const disabled = fields.some((field) => field.disabled);
  const invalid = fields.some((field) => field.invalid);

  const context = useMemo(
    () => ({
      addField: (field: FieldState) => {
        setFields((current) => [...current, field]);

        return () => setFields((current) => current.filter((other) => other !== field));
      },
      setFocused,
    }),
    [],
  );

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

  // A layout effect, so the frame never paints without its field's state.
  useLayoutEffect(
    () => (disabled || invalid ? frame?.addField({ disabled, invalid }) : undefined),
    [disabled, frame, invalid],
  );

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
