import {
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
import { Badge } from '../Badge';
import { Button, type ButtonProps } from '../Button';
import { field } from '../helpers/field';
import { flattenChildren } from '../helpers/flattenChildren';
import { Icon, IconLook, type IconProps } from '../helpers/Icon';
import { labelText } from '../helpers/labelText';
import { Input, type InputProps } from './Input';

type InputGroupAlign = 'block-end' | 'block-start' | 'inline-end' | 'inline-start';

const inputGroup = tv({
  compoundVariants: [
    // Like the web's `has-[>button]` and `has-[>:last-child[data-slot=badge]]` margins.
    { align: 'inline-end', className: { addon: '-me-2' }, holds: 'button' },
    { align: 'inline-end', className: { addon: '-me-1.5' }, holds: 'badge' },
    { align: 'inline-start', className: { addon: '-ms-2' }, holds: 'button' },
    { align: 'inline-start', className: { addon: '-ms-1.5' }, holds: 'badge' },
    { align: ['block-end', 'block-start'], className: { addon: 'px-2.5' }, isSmall: true },
    { align: 'inline-end', className: { addon: 'pe-2.5' }, isSmall: true },
    { align: 'inline-start', className: { addon: 'ps-2.5' }, isSmall: true },
    { className: { input: 'pe-1.5' }, hasInlineEnd: true, size: 'sm' },
    { className: { input: 'ps-1.5' }, hasInlineStart: true, size: 'sm' },
  ],
  slots: {
    addon: 'flex-row items-center justify-center gap-2',
    addonText: 'text-foreground font-sans text-[14px]',
    base: '',
    icon: '-mx-0.5 size-4 opacity-80',
    input: '',
    row: 'flex-row items-center',
    text: 'text-muted-foreground font-sans text-[14px]',
  },
  variants: {
    align: {
      'block-end': { addon: 'w-full justify-start px-3 pb-3' },
      'block-start': { addon: 'w-full justify-start px-3 pt-3' },
      'inline-end': { addon: 'pe-3' },
      'inline-start': { addon: 'ps-3' },
    },
    divided: {
      true: { input: 'border-input border-s' },
    },
    hasBlock: {
      false: { base: 'flex-row items-center' },
      true: { base: 'flex-col' },
    },
    hasInlineEnd: {
      true: { input: 'pe-2' },
    },
    hasInlineStart: {
      true: { input: 'ps-2' },
    },
    holds: {
      badge: {},
      // The button dims its own icons, and the web leaves those beside it whole.
      button: { icon: 'opacity-100' },
    },
    isSmall: { true: {} },
    // 2pt shorter than a framed `Input`: the group's border adds them back.
    size: {
      lg: { input: 'h-8.5' },
      md: { input: 'h-7.5' },
      sm: { input: 'h-6.5' },
    },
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
  /** Whether an input is `sm`: the addons then sit closer to the edges. */
  isSmall: boolean;
  setInputStates: React.Dispatch<React.SetStateAction<InputStates>>;
};

/** Each input's state, `null` once it unmounts. */
type InputStates = Map<string, null | Pick<InputProps, 'disabled' | 'invalid' | 'size'>>;

const InputGroupContext = createContext<InputGroupContextValue | null>(null);

/** Whether an input follows another one in the group, and draws a divider before it. */
const DividedContext = createContext(false);

export type InputGroupAddonProps = React.ComponentProps<typeof Pressable> & {
  align?: InputGroupAlign;
  /** Text is wrapped in a label, and `InputGroup.Icon` takes its color. */
  children?: ReactNode;
};

export type InputGroupButtonProps = ButtonProps & { align?: InputGroupAlign };

export type InputGroupIconProps = IconProps;

export type InputGroupInputProps = Omit<InputProps, 'unstyled'>;

export type InputGroupProps = React.ComponentProps<typeof View>;

export type InputGroupTextProps = React.ComponentProps<typeof Text>;

/** The part an addon holds that moves it closer to the edge: a button, or a badge at its end. */
function getHeldPart(children: ReactNode) {
  const items = flattenChildren(children);
  const isPart = (item: ReactNode, part: unknown) => isValidElement(item) && item.type === part;

  if (items.some((item) => isPart(item, Button))) return 'button';

  return isPart(items[items.length - 1], Badge) ? 'badge' : undefined;
}

/** Pressing an addon focuses the first input, like clicking it on the web. */
function InputGroupAddon({
  align = 'inline-start',
  children,
  className,
  onPress,
  ...props
}: InputGroupAddonProps) {
  const group = useInputGroup('Addon');
  const holds = getHeldPart(children);
  const label = styles.addonText();

  return (
    <Pressable
      accessible={false}
      className={styles.addon({ align, className, holds, isSmall: group.isSmall })}
      onPress={(event) => {
        onPress?.(event);
        [...group.inputs.values()].find(Boolean)?.focus();
      }}
      {...props}
    >
      <IconLook icon={styles.icon({ holds })} label={label}>
        {labelText(children, label)}
      </IconLook>
    </Pressable>
  );
}

function InputGroupButton({
  align = 'inline-end',
  size = 'icon-xs',
  variant = 'ghost',
  ...props
}: InputGroupButtonProps) {
  return (
    <InputGroupAddon align={align}>
      <Button size={size} variant={variant} {...props} />
    </InputGroupAddon>
  );
}

/** 16px in `InputGroup.Button` too, where an `icon-xs` button alone has 14px icons. */
function InputGroupIcon({ className, ...props }: InputGroupIconProps) {
  return <Icon className={cn('size-4', className)} {...props} />;
}

function InputGroupInput({
  className,
  disabled,
  invalid,
  ref,
  size = 'md',
  ...props
}: InputGroupInputProps) {
  const group = useInputGroup('Input');
  const divided = use(DividedContext);
  const { inputs, setInputStates } = group;
  const id = useId();

  // The web's group reads its inputs in CSS, with `has-[input[aria-invalid]]`.
  // Uniwind has no `has-*` on native, so each input tells the group its state,
  // in a layout effect so the frame never paints without it.
  useLayoutEffect(() => {
    setInputStates((states) => new Map(states).set(id, { disabled, invalid, size }));
    return () => setInputStates((states) => new Map(states).set(id, null));
  }, [disabled, id, invalid, setInputStates, size]);

  return (
    <Input
      className={styles.input({
        className,
        divided,
        hasInlineEnd: group.hasInlineEnd,
        hasInlineStart: group.hasInlineStart,
        size,
      })}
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

function InputGroupRoot({ children, className, onBlur, onFocus, ...props }: InputGroupProps) {
  const [focused, setFocused] = useState(false);
  const [inputStates, setInputStates] = useState<InputStates>(() => new Map());
  const [inputs] = useState<InputGroupContextValue['inputs']>(() => new Map());
  const parts = sortChildren(children);
  const hasInlineEnd = parts['inline-end'].length > 0;
  const hasInlineStart = parts['inline-start'].length > 0;
  const states = [...inputStates.values()];
  const isSmall = states.some((state) => state?.size === 'sm');

  const context = useMemo(
    () => ({
      hasInlineEnd,
      hasInlineStart,
      inputs,
      isSmall,
      setInputStates,
    }),
    [hasInlineEnd, hasInlineStart, inputs, isSmall],
  );

  const hasBlock = parts['block-start'].length > 0 || parts['block-end'].length > 0;
  const disabled = states.some((state) => state?.disabled);
  const invalid = states.some((state) => state?.invalid);
  const fields = parts.field.filter((child) => isValidElement(child));
  const firstInput = fields.find((child) => child.type !== InputGroupText);
  const row = [
    ...parts['inline-start'],
    ...fields.map((child) => (
      <DividedContext key={child.key} value={child !== firstInput}>
        {child}
      </DividedContext>
    )),
    ...parts['inline-end'],
  ];

  return (
    <InputGroupContext value={context}>
      <View
        className={cn(
          field({ disabled, focused, invalid }).frame(),
          styles.base({ hasBlock }),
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

  for (const child of flattenChildren(children)) {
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
  Icon: InputGroupIcon,
  Input: InputGroupInput,
  Text: InputGroupText,
});

export { InputGroup };
