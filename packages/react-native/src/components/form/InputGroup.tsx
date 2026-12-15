import {
  Children,
  createContext,
  isValidElement,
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
import { Input, type InputProps } from './Input';

type InputGroupAlign = 'block-end' | 'block-start' | 'inline-end' | 'inline-start';

// The web's addon paddings. Addons holding a button sit
// closer to the edge, like the web's `has-[>button]` margins.
const inputGroup = tv({
  compoundVariants: [
    {
      className: { base: 'border-destructive/64 outline-destructive/16' },
      focused: true,
      invalid: true,
    },
  ],
  slots: {
    addon: 'flex-row items-center justify-center gap-2',
    addonText: 'text-foreground font-sans text-[14px]',
    base: '',
    buttonAddon: '',
    input: '',
    row: 'flex-row items-center',
    text: 'text-muted-foreground font-sans text-[14px]',
  },
  variants: {
    align: {
      'block-end': { addon: 'w-full justify-start px-3 pb-3' },
      'block-start': { addon: 'w-full justify-start px-3 pt-3' },
      'inline-end': { addon: 'pe-3', buttonAddon: 'pe-1' },
      'inline-start': { addon: 'ps-3', buttonAddon: 'ps-1' },
    },
    focused: {
      true: { base: 'border-ring outline-ring/24 outline-3' },
    },
    hasBlock: {
      false: { base: 'h-8 flex-row items-center' },
      true: { base: 'flex-col' },
    },
    hasInlineEnd: {
      true: { input: 'pe-2' },
    },
    hasInlineStart: {
      true: { input: 'ps-2' },
    },
    invalid: { true: {} },
  },
});

const styles = inputGroup();

type InputGroupContextValue = {
  hasInlineEnd: boolean;
  hasInlineStart: boolean;
  /**
   * The group's inputs, in order: its addons focus the first one. An input that
   * detaches leaves `null`, so a re-render keeps its place.
   */
  inputs: Map<string, null | TextInputInstance>;
  setInputStates: React.Dispatch<React.SetStateAction<InputState[]>>;
};

type InputState = Pick<InputProps, 'disabled' | 'invalid'>;

const InputGroupContext = createContext<InputGroupContextValue | null>(null);

export type InputGroupAddonProps = React.ComponentProps<typeof Pressable> & {
  align?: InputGroupAlign;
  /** Text is wrapped in a label; other children, such as icons, render as they are. */
  children?: ReactNode;
};

export type InputGroupButtonProps = ButtonProps & { align?: InputGroupAlign };

export type InputGroupInputProps = Omit<InputProps, 'unstyled'>;

export type InputGroupProps = React.ComponentProps<typeof View>;

export type InputGroupTextProps = React.ComponentProps<typeof Text>;

/** Pressing an addon focuses the first input, like clicking it on the web. */
function InputGroupAddon({
  align = 'inline-start',
  children,
  className,
  ...props
}: InputGroupAddonProps) {
  const group = useInputGroup('Addon');

  return (
    <Pressable
      accessible={false}
      className={styles.addon({ align, className })}
      onPress={() => [...group.inputs.values()].find(Boolean)?.focus()}
      {...props}
    >
      {Children.map(children, (child) =>
        typeof child === 'string' || typeof child === 'number' ? (
          <Text className={styles.addonText()}>{child}</Text>
        ) : (
          child
        ),
      )}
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
    <InputGroupAddon align={align} className={styles.buttonAddon({ align })}>
      <Button className={className} size={size} variant={variant} {...props} />
    </InputGroupAddon>
  );
}

function InputGroupInput({ className, disabled, invalid, ref, ...props }: InputGroupInputProps) {
  const group = useInputGroup('Input');
  const { inputs, setInputStates } = group;
  const id = useId();

  // The web's group reads its inputs in CSS, with `has-[input[aria-invalid]]`.
  // Uniwind has no `has-*` on native, so each input tells the group its state,
  // in a layout effect so the frame never paints without it.
  useLayoutEffect(() => {
    const state = { disabled, invalid };
    setInputStates((states) => [...states, state]);
    return () => setInputStates((states) => states.filter((inputState) => inputState !== state));
  }, [disabled, invalid, setInputStates]);

  return (
    <Input
      className={styles.input({
        className,
        hasInlineEnd: group.hasInlineEnd,
        hasInlineStart: group.hasInlineStart,
      })}
      disabled={disabled}
      invalid={invalid}
      ref={composeRefs(ref, (input) => {
        inputs.set(id, input);
      })}
      unstyled
      {...props}
    />
  );
}

function InputGroupRoot({ children, className, onBlur, onFocus, ...props }: InputGroupProps) {
  const [focused, setFocused] = useState(false);
  const [inputStates, setInputStates] = useState<InputState[]>([]);
  const [inputs] = useState<InputGroupContextValue['inputs']>(() => new Map());
  const parts = sortChildren(children);
  const hasInlineEnd = parts['inline-end'].length > 0;
  const hasInlineStart = parts['inline-start'].length > 0;
  const context = useMemo(
    () => ({
      hasInlineEnd,
      hasInlineStart,
      inputs,
      setInputStates,
    }),
    [hasInlineEnd, hasInlineStart, inputs],
  );
  const hasBlock = parts['block-start'].length > 0 || parts['block-end'].length > 0;
  const disabled = inputStates.some((state) => state.disabled);
  const invalid = inputStates.some((state) => state.invalid);
  const row = [...parts['inline-start'], ...parts.field, ...parts['inline-end']];

  return (
    <InputGroupContext value={context}>
      <View
        className={cn(
          field({ disabled, invalid }).frame(),
          styles.base({ focused, hasBlock, invalid }),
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
      >
        {hasBlock ? (
          <>
            {parts['block-start']}
            <View className={styles.row()}>{row}</View>
            {parts['block-end']}
          </>
        ) : (
          row
        )}
      </View>
    </InputGroupContext>
  );
}

function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return <Text className={styles.text({ className })} numberOfLines={1} {...props} />;
}

/** Splits the group's direct children by `align`, since React Native has no CSS `order`. */
function sortChildren(children: ReactNode) {
  const parts: Record<'field' | InputGroupAlign, ReactNode[]> = {
    'block-end': [],
    'block-start': [],
    field: [],
    'inline-end': [],
    'inline-start': [],
  };

  for (const child of Children.toArray(children)) {
    if (
      isValidElement<{ align?: InputGroupAlign }>(child) &&
      (child.type === InputGroupAddon || child.type === InputGroupButton)
    ) {
      const fallback = child.type === InputGroupButton ? 'inline-end' : 'inline-start';
      parts[child.props.align ?? fallback].push(child);
    } else {
      parts.field.push(child);
    }
  }

  return parts;
}

function useInputGroup(part: string) {
  const group = use(InputGroupContext);
  if (!group) throw new Error(`InputGroup.${part} must be inside an InputGroup.`);
  return group;
}

/**
 * Places addons around the input and frames the group like an `Input`. The
 * frame hears its inputs' focus, since React Native's focus events bubble.
 */
const InputGroup = Object.assign(InputGroupRoot, {
  Addon: InputGroupAddon,
  Button: InputGroupButton,
  Input: InputGroupInput,
  Text: InputGroupText,
});

export { InputGroup };
