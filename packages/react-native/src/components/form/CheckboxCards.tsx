import { Children, createContext, use, useMemo } from 'react';
import { Pressable, Text, View } from 'react-native';

import { tv } from '../../lib/tv';
import { choice, choiceHitSlop } from '../helpers/choice';
import { Pop } from '../helpers/Pop';
import { useControllableState } from '../helpers/useControllableState';

// Same slots, classes and order as `CheckboxCards` in @pickle-ui/react, with the cards' look from
// `choice`. Without SVG, `indicatorCheck` is the bottom and right borders of a rotated box, as in
// `Checkbox`. React Native has no CSS grid: lay the cards out with `flex-row flex-wrap` and a
// `basis-*` on each card.
const checkboxCards = tv({
  extend: choice,
  slots: {
    base: 'gap-2',
    indicator: [
      'border-input bg-background size-4.5 shrink-0 rounded-[4px] border',
      'items-center justify-center',
    ],
    indicatorCheck: [
      'border-primary-foreground -mt-px rotate-45',
      'h-[9px] w-[5px] border-b-[1.5px] border-r-[1.5px]',
    ],
  },
  variants: {
    checked: {
      false: { indicator: 'dark:bg-input/32' },
      true: { indicator: 'border-primary bg-primary' },
    },
  },
});

const styles = checkboxCards();

type CheckboxCardsContextValue = {
  disabled: boolean;
  invalid: boolean;
  onToggle: (value: string) => void;
  value: string[];
};

const CheckboxCardsContext = createContext<CheckboxCardsContextValue | null>(null);
const CheckboxCardsItemContext = createContext(false);

export type CheckboxCardsIndicatorProps = React.ComponentProps<typeof View>;

export type CheckboxCardsItemProps = Omit<React.ComponentProps<typeof Pressable>, 'children'> & {
  /** Free content. Text is wrapped in the card's label; other children render as they are. */
  children?: React.ReactNode;
  /** Marks the choice as invalid, like the web's `aria-invalid`. */
  invalid?: boolean;
  value: string;
};

export type CheckboxCardsProps = React.ComponentProps<typeof View> & {
  defaultValue?: string[];
  disabled?: boolean;
  /** Marks every card as invalid, as a field error does on the web. */
  invalid?: boolean;
  onValueChange?: (value: string[]) => void;
  /** The `value` of every checked card. */
  value?: string[];
};

function CheckboxCardsIndicator({ className, ...props }: CheckboxCardsIndicatorProps) {
  const checked = use(CheckboxCardsItemContext);

  return (
    <View className={styles.indicator({ checked, className })} {...props}>
      <Pop visible={checked}>
        <View className={styles.indicatorCheck()} />
      </Pop>
    </View>
  );
}

// Unlike the web, no press scale: native buttons don't scale either.
function CheckboxCardsItem({
  accessibilityState,
  children,
  className,
  invalid = false,
  value,
  ...props
}: CheckboxCardsItemProps) {
  const group = use(CheckboxCardsContext);
  if (!group) throw new Error('CheckboxCards.Item must be inside a CheckboxCards.');

  const checked = group.value.includes(value);
  const disabled = group.disabled || Boolean(props.disabled);

  return (
    <CheckboxCardsItemContext value={checked}>
      <Pressable
        accessibilityState={{ ...accessibilityState, checked, disabled }}
        aria-checked={checked}
        aria-disabled={disabled}
        className={styles.item({ checked, className, invalid: invalid || group.invalid })}
        hitSlop={choiceHitSlop}
        onPress={() => group.onToggle(value)}
        role="checkbox"
        {...props}
        // After the spread, so the group's `disabled` reaches the item.
        disabled={disabled}
      >
        {Children.map(children, (child) =>
          typeof child === 'string' || typeof child === 'number' ? (
            <Text className={styles.itemLabel()}>{child}</Text>
          ) : (
            child
          ),
        )}
      </Pressable>
    </CheckboxCardsItemContext>
  );
}

const NO_VALUES: string[] = [];

function CheckboxCardsRoot({
  className,
  defaultValue = NO_VALUES,
  disabled = false,
  invalid = false,
  onValueChange,
  value,
  ...props
}: CheckboxCardsProps) {
  // `value` stays out of the spread: a `View` has none.
  const [checked, setChecked] = useControllableState(value, defaultValue, onValueChange);

  const context = useMemo(
    () => ({
      disabled,
      invalid,
      onToggle: (next: string) =>
        setChecked(
          checked.includes(next) ? checked.filter((item) => item !== next) : [...checked, next],
        ),
      value: checked,
    }),
    [checked, disabled, invalid, setChecked],
  );

  return (
    <CheckboxCardsContext value={context}>
      <View className={styles.base({ className })} role="group" {...props} />
    </CheckboxCardsContext>
  );
}

/**
 * Picks any number of options among a few, each drawn as a card the user taps.
 * `CheckboxCards.Indicator` adds a checkbox where it is placed.
 */
const CheckboxCards = Object.assign(CheckboxCardsRoot, {
  Indicator: CheckboxCardsIndicator,
  Item: CheckboxCardsItem,
});

export { CheckboxCards };
