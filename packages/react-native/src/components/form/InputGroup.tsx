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
import { Button, type ButtonProps } from '../Button';
import { field } from '../helpers/field';
import { Input, type InputProps } from './Input';

type InputGroupAlign = 'block-end' | 'block-start' | 'inline-end' | 'inline-start';

// The web's addon paddings. Addons holding a button sit
// closer to the edge, like the web's `has-[>button]` margins.
const addonClasses = {
  'block-end': 'w-full justify-start px-3 pb-3',
  'block-start': 'w-full justify-start px-3 pt-3',
  'inline-end': 'pe-3',
  'inline-start': 'ps-3',
} as const;
const buttonAddonClasses = {
  'block-end': '',
  'block-start': '',
  'inline-end': 'pe-1',
  'inline-start': 'ps-1',
} as const;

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
      className={cn('flex-row items-center justify-center gap-2', addonClasses[align], className)}
      onPress={() => [...group.inputs.values()].find(Boolean)?.focus()}
      {...props}
    >
      {Children.map(children, (child) =>
        typeof child === 'string' || typeof child === 'number' ? (
          <Text className="text-foreground font-sans text-[14px]">{child}</Text>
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
    <InputGroupAddon align={align} className={buttonAddonClasses[align]}>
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
      className={cn(group.hasInlineStart && 'ps-2', group.hasInlineEnd && 'pe-2', className)}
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

/**
 * Places addons around the input and frames the group like an `Input`. The
 * frame hears its inputs' focus, since React Native's focus events bubble.
 */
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
          field.frame({ disabled, invalid }),
          focused && 'border-ring outline-ring/24 outline-3',
          focused && invalid && 'border-destructive/64 outline-destructive/16',
          hasBlock ? 'flex-col' : 'h-8 flex-row items-center',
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
            <View className="flex-row items-center">{row}</View>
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
  return (
    <Text
      className={cn('text-muted-foreground font-sans text-[14px]', className)}
      numberOfLines={1}
      {...props}
    />
  );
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

const InputGroup = Object.assign(InputGroupRoot, {
  Addon: InputGroupAddon,
  Button: InputGroupButton,
  Input: InputGroupInput,
  Text: InputGroupText,
});

export { InputGroup };
