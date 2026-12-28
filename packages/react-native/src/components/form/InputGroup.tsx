import { inputGroupStyles } from '@pickle-ui/core/styles/input-group';
import {
  createContext,
  type ReactNode,
  use,
  useId,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';
import { Pressable, Text, type TextInputInstance, View } from 'react-native';

import { cn } from '../../lib/cn';
import { composeRefs } from '../../lib/compose-refs';
import { tv } from '../../lib/tv';
import { Button, type ButtonProps } from '../Button';
import { field } from '../helpers/field';
import { Icon, IconLook, type IconProps } from '../helpers/Icon';
import { Input, type InputProps } from './Input';

type InputGroupAlign = 'block-end' | 'block-start' | 'inline-end' | 'inline-start';

const inputGroup = tv({
  compoundVariants: [
    {
      className: { base: 'border-destructive/64 outline-destructive/16' },
      focused: true,
      invalid: true,
    },
  ],
  extend: inputGroupStyles,
  slots: {
    addonText: 'text-foreground font-sans text-[14px]',
    text: 'font-sans text-[14px]',
  },
  variants: {
    focused: {
      true: { base: 'border-ring outline-ring/24 outline-3' },
    },
    invalid: { true: {} },
  },
});

const styles = inputGroup();

type InputGroupContextValue = {
  /**
   * The group's inputs, in order: its addons focus the first one. An input that
   * detaches leaves `null`, so a re-render keeps its place.
   */
  inputs: Map<string, null | TextInputInstance>;
  setInputStates: React.Dispatch<React.SetStateAction<InputStates>>;
};

/** Each input's state, `null` once it unmounts. */
type InputStates = Map<string, null | Pick<InputProps, 'disabled' | 'invalid'>>;

const InputGroupContext = createContext<InputGroupContextValue | null>(null);

export type InputGroupAddonProps = React.ComponentProps<typeof Pressable> & {
  /**
   * Its side of the input, which sets its padding. After the input, set `inline-end` or `block-end`.
   */
  align?: InputGroupAlign;
  /** Text is wrapped in a label, and `InputGroup.Icon` takes its color. */
  children?: ReactNode;
};

export type InputGroupButtonProps = ButtonProps & {
  /** The side of the input it sits on. For a button above or below, use `InputGroup.Addon`. */
  align?: 'inline-end' | 'inline-start';
};

export type InputGroupIconProps = IconProps;

export type InputGroupInputProps = Omit<InputProps, 'unstyled'>;

export type InputGroupProps = React.ComponentProps<typeof View>;

export type InputGroupTextProps = React.ComponentProps<typeof Text>;

/** Pressing an addon focuses the first input, like clicking it on the web. */
function InputGroupAddon({
  align = 'inline-start',
  children,
  className,
  onPress,
  ...props
}: InputGroupAddonProps) {
  const group = useInputGroup('Addon');

  return (
    <Pressable
      accessible={false}
      className={cn(styles.addon({ align }), className)}
      onPress={(event) => {
        onPress?.(event);
        [...group.inputs.values()].find(Boolean)?.focus();
      }}
      {...props}
    >
      <IconLook icon={styles.icon()} label={styles.addonText()}>
        {children}
      </IconLook>
    </Pressable>
  );
}

function InputGroupButton({
  align = 'inline-end',
  className,
  size = 'icon-xs',
  variant = 'ghost',
  ...props
}: InputGroupButtonProps) {
  return (
    <Button
      className={cn(styles.button({ align }), className)}
      size={size}
      variant={variant}
      {...props}
    />
  );
}

function InputGroupIcon(props: InputGroupIconProps) {
  return <Icon {...props} />;
}

function InputGroupInput({
  className,
  disabled,
  invalid,
  ref,
  size = 'md',
  ...props
}: InputGroupInputProps) {
  const { inputs, setInputStates } = useInputGroup('Input');
  const id = useId();

  // The web's group reads its inputs in CSS, with `has-[input[aria-invalid]]`.
  // Uniwind has no `has-*` on native, so each input tells the group its state,
  // in a layout effect so the frame never paints without it.
  useLayoutEffect(() => {
    setInputStates((states) => new Map(states).set(id, { disabled, invalid }));
    return () => setInputStates((states) => new Map(states).set(id, null));
  }, [disabled, id, invalid, setInputStates]);

  return (
    <Input
      className={cn(styles.input({ size }), className)}
      disabled={disabled}
      invalid={invalid}
      ref={composeRefs(ref, (input) => {
        inputs.set(id, input);
      })}
      size={size}
      unstyled
      {...props}
    />
  );
}

function InputGroupRoot({ className, onBlur, onFocus, ...props }: InputGroupProps) {
  const [isFocused, setFocused] = useState(false);
  const [inputStates, setInputStates] = useState<InputStates>(() => new Map());
  const [inputs] = useState<InputGroupContextValue['inputs']>(() => new Map());
  const context = useMemo(() => ({ inputs, setInputStates }), [inputs]);
  const states = [...inputStates.values()];
  const isDisabled = states.some((state) => state?.disabled);
  const isInvalid = states.some((state) => state?.invalid);

  return (
    <InputGroupContext value={context}>
      <View
        className={cn(
          field({ disabled: isDisabled, invalid: isInvalid }).frame(),
          styles.base({ focused: isFocused, invalid: isInvalid }),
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
        role="group"
        {...props}
      />
    </InputGroupContext>
  );
}

function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return <Text className={cn(styles.text(), className)} numberOfLines={1} {...props} />;
}

function useInputGroup(part: string) {
  const group = use(InputGroupContext);
  if (!group) throw new Error(`InputGroup.${part} must be inside an InputGroup.`);
  return group;
}

/**
 * Frames a text field with icons, text or buttons around it, in the order they are written. The
 * frame hears its inputs' focus, since React Native's focus events bubble.
 */
const InputGroup = Object.assign(InputGroupRoot, {
  Addon: InputGroupAddon,
  Button: InputGroupButton,
  Icon: InputGroupIcon,
  Input: InputGroupInput,
  Text: InputGroupText,
});

export { InputGroup };
