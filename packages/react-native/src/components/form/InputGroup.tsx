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
import {
  type BlurEvent,
  type FocusEvent,
  Pressable,
  Text,
  type TextInputInstance,
  View,
} from 'react-native';

import { cn } from '../../lib/cn';
import { composeRefs } from '../../lib/compose-refs';
import { tv } from '../../lib/tv';
import { Button, type ButtonProps } from '../Button';
import { field } from '../helpers/field';
import { Icon, IconLook, type IconProps } from '../helpers/Icon';
import { Input, type InputProps } from './Input';
import { Textarea, type TextareaProps } from './Textarea';

type InputGroupAlign = 'block-end' | 'block-start' | 'inline-end' | 'inline-start';

const inputGroup = tv({
  extend: inputGroupStyles,
  slots: {
    addonText: 'text-foreground min-w-0 shrink font-sans text-[14px]',
    // Over the `min-w-0` an unstyled `Input` has in a browser.
    input: 'web:min-w-16',
    text: 'font-sans text-[14px]',
  },
  variants: {
    // The frame already fades what it holds.
    groupDisabled: {
      true: { button: 'disabled:opacity-100' },
    },
    hasBlockAddon: {
      true: { base: 'flex-wrap' },
    },
  },
});

const styles = inputGroup();

type InputGroupContextValue = {
  /**
   * The group's inputs, in order: its addons focus the first one. An input that
   * detaches leaves `null`, so a re-render keeps its place.
   */
  inputs: Map<string, null | TextInputInstance>;
  isDisabled: boolean;
  setFocused: (focused: boolean) => void;
  setPartStates: React.Dispatch<React.SetStateAction<PartStates>>;
};

/** What the frame draws for a part. */
type PartState = Pick<InputProps, 'disabled' | 'invalid'> & {
  /** An addon that fills a line. */
  block?: boolean;
};

/** Each part's state, `null` once it unmounts. */
type PartStates = Map<string, null | PartState>;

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

export type InputGroupTextareaProps = Omit<TextareaProps, 'unstyled'>;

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
  usePartState(useId(), { block: align.startsWith('block') });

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
      <IconLook icon={styles.icon()} label={styles.addonText()} numberOfLines={1}>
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
  const { isDisabled } = useInputGroup('Button');

  return (
    <Button
      className={cn(styles.button({ align, groupDisabled: isDisabled }), className)}
      size={size}
      variant={variant}
      {...props}
    />
  );
}

function InputGroupIcon(props: InputGroupIconProps) {
  return <Icon {...props} />;
}

function InputGroupInput({ className, size = 'md', ...props }: InputGroupInputProps) {
  const fieldProps = useGroupField('Input', props);

  return (
    <Input
      className={cn(styles.input({ size }), className)}
      size={size}
      unstyled
      {...props}
      {...fieldProps}
    />
  );
}

function InputGroupRoot({ className, ...props }: InputGroupProps) {
  const [isFocused, setFocused] = useState(false);
  const [partStates, setPartStates] = useState<PartStates>(() => new Map());
  const [inputs] = useState<InputGroupContextValue['inputs']>(() => new Map());
  const states = [...partStates.values()];
  const hasBlockAddon = states.some((state) => state?.block);
  const isDisabled = states.some((state) => state?.disabled);
  const isInvalid = states.some((state) => state?.invalid);
  const context = useMemo(
    () => ({ inputs, isDisabled, setFocused, setPartStates }),
    [inputs, isDisabled],
  );

  return (
    <InputGroupContext value={context}>
      <View
        className={cn(
          field({ disabled: isDisabled, focused: isFocused, invalid: isInvalid }).frame(),
          styles.base({ hasBlockAddon }),
          className,
        )}
        role="group"
        {...props}
      />
    </InputGroupContext>
  );
}

function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return <Text className={cn(styles.text(), className)} numberOfLines={1} {...props} />;
}

function InputGroupTextarea({ className, ...props }: InputGroupTextareaProps) {
  const fieldProps = useGroupField('Textarea', props);

  return (
    <Textarea className={cn(styles.textarea(), className)} unstyled {...props} {...fieldProps} />
  );
}

/** Ties a text field to the group, which draws its frame and focuses it from the addons. */
function useGroupField(
  part: string,
  {
    disabled,
    invalid,
    onBlur,
    onFocus,
    ref,
  }: Pick<InputProps, 'disabled' | 'invalid' | 'onBlur' | 'onFocus' | 'ref'>,
) {
  const { inputs, setFocused } = useInputGroup(part);
  const id = useId();
  usePartState(id, { disabled, invalid });

  return {
    onBlur: (event: BlurEvent) => {
      setFocused(false);
      onBlur?.(event);
    },
    onFocus: (event: FocusEvent) => {
      setFocused(true);
      onFocus?.(event);
    },
    ref: composeRefs(ref, (input) => {
      inputs.set(id, input);
    }),
  };
}

function useInputGroup(part: string) {
  const group = use(InputGroupContext);
  if (!group) throw new Error(`InputGroup.${part} must be inside an InputGroup.`);
  return group;
}

/**
 * Tells the group the part's state. The web's group reads its parts in CSS, with
 * `has-[input[aria-invalid]]`: Uniwind has no `has-*` on native. In a layout effect, so the frame
 * never paints without it.
 */
function usePartState(id: string, { block, disabled, invalid }: PartState) {
  const { setPartStates } = useInputGroup('Input');

  useLayoutEffect(() => {
    setPartStates((states) => new Map(states).set(id, { block, disabled, invalid }));
    return () => setPartStates((states) => new Map(states).set(id, null));
  }, [block, disabled, id, invalid, setPartStates]);
}

/** Frames a text field with icons, text or buttons around it, in the order they are written. */
const InputGroup = Object.assign(InputGroupRoot, {
  Addon: InputGroupAddon,
  Button: InputGroupButton,
  Icon: InputGroupIcon,
  Input: InputGroupInput,
  Text: InputGroupText,
  Textarea: InputGroupTextarea,
});

export { InputGroup };
