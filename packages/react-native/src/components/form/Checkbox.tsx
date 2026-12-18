import { Animated, Pressable, View } from 'react-native';

import { tv } from '../../lib/tv';
import { useAnimatedTo } from '../helpers/motion';
import { Pop } from '../helpers/Pop';
import { useControllableState } from '../helpers/useControllableState';
import { FormLabel } from './FormLabel';

// Same box sizes as `Checkbox` in @pickle-ui/react. The web draws Tabler's check and minus icons.
// Without SVG, the check is the bottom and right borders of a rotated box, and the minus a bar.
const checkbox = tv({
  slots: {
    base: 'disabled:opacity-64',
    box: [
      'border-input bg-background items-center justify-center rounded-[4px] border',
      'shadow-xs shadow-black/5',
      'dark:bg-input/32',
    ],
    check: 'border-primary-foreground -mt-px rotate-45',
    fill: 'bg-primary absolute -inset-px items-center justify-center rounded-[4px]',
    minus: 'bg-foreground rounded-full',
    tick: 'items-center justify-center',
  },
  variants: {
    flat: {
      true: { box: 'shadow-none' },
    },
    invalid: {
      true: { box: 'border-destructive/36' },
    },
    labelled: {
      false: { base: 'self-start' },
      true: { base: 'flex-row items-center gap-2' },
    },
    size: {
      md: {
        box: 'size-4.5',
        check: 'h-[9px] w-[5px] border-b-[1.5px] border-r-[1.5px]',
        minus: 'h-[1.5px] w-2',
      },
      sm: {
        box: 'size-3.5',
        check: 'h-[7px] w-[4px] border-b-[1.25px] border-r-[1.25px]',
        minus: 'h-[1.25px] w-1.5',
      },
    },
  },
});

const styles = checkbox();

// Stretches the box to a 44pt touch target, vertically only when a label already widens it.
const boxHitSlop = { md: 13, sm: 15 } as const;
const fieldHitSlop = {
  md: { bottom: 13, top: 13 },
  sm: { bottom: 15, top: 15 },
} as const;

// The square the check is drawn in, wiped from left to right.
const tickSize = { md: 12, sm: 10 } as const;

export type CheckboxProps = Omit<
  React.ComponentProps<typeof Pressable>,
  'children' | 'disabled'
> & {
  checked?: boolean;
  /** Class overrides for the row around the box and label, the check and the label. */
  classNames?: { field?: string; indicator?: string; label?: string };
  defaultChecked?: boolean;
  disabled?: boolean;
  /** Shows a minus instead of the check, for a partly selected group. */
  indeterminate?: boolean;
  /** Marks the value as invalid, like the web's `aria-invalid`. */
  invalid?: boolean;
  /** Text next to the box; pressing it toggles the checkbox and names it. */
  label?: React.ReactNode;
  onCheckedChange?: (checked: boolean) => void;
  size?: 'md' | 'sm';
};

/**
 * A checkbox, like `Checkbox` in @pickle-ui/react. Give it a `label`, or an
 * `accessibilityLabel` when visible text elsewhere names it.
 */
export function Checkbox({
  accessibilityState,
  checked,
  className,
  classNames,
  defaultChecked = false,
  disabled = false,
  indeterminate = false,
  invalid = false,
  label,
  onCheckedChange,
  size = 'md',
  ...props
}: CheckboxProps) {
  // `checked` stays out of the spread: a `Pressable` has none.
  const [isChecked, setChecked] = useControllableState(checked, defaultChecked, onCheckedChange);
  return (
    // `role` and `aria-*` are React Native's current accessibility props;
    // `accessibilityState` keeps any extra state the caller passes.
    <Pressable
      accessibilityState={{
        ...accessibilityState,
        checked: indeterminate ? 'mixed' : isChecked,
        disabled,
      }}
      aria-checked={indeterminate ? 'mixed' : isChecked}
      aria-disabled={disabled}
      className={styles.base({
        className: label ? classNames?.field : undefined,
        labelled: Boolean(label),
      })}
      disabled={disabled}
      hitSlop={label ? fieldHitSlop[size] : boxHitSlop[size]}
      onPress={() => setChecked(!isChecked)}
      role="checkbox"
      {...props}
    >
      <CheckboxBox
        checked={isChecked}
        className={className}
        disabled={disabled}
        indeterminate={indeterminate}
        indicatorClassName={classNames?.indicator}
        invalid={invalid}
        size={size}
      />
      {label ? <FormLabel className={classNames?.label}>{label}</FormLabel> : null}
    </Pressable>
  );
}

/** The animated box of a `Checkbox`, which `CheckboxCards.Indicator` draws too. */
export function CheckboxBox({
  checked,
  className,
  disabled,
  indeterminate,
  indicatorClassName,
  invalid,
  size,
  ...props
}: Omit<React.ComponentProps<typeof View>, 'children'> & {
  checked: boolean;
  className?: string;
  disabled: boolean;
  indeterminate: boolean;
  indicatorClassName?: string;
  invalid: boolean;
  size: 'md' | 'sm';
}) {
  const filled = checked && !indeterminate;
  // The fill fades like the web indicator, and the check is revealed once the fill shows. Once
  // the fill has faded out, the check hides again, so it draws on the next check.
  const fill = useAnimatedTo({ duration: 'short', toValue: filled ? 1 : 0 });
  const tick = useAnimatedTo(
    filled
      ? { delay: 50, duration: 'normal', toValue: 1 }
      : { delay: 100, duration: 0, toValue: 0 },
  );

  const side = tickSize[size];
  // The clip slides in from the left while its content slides the other way, so the check
  // stays put and shows from left to right.
  const clipX = tick.interpolate({ inputRange: [0, 1], outputRange: [-side, 0] });
  const contentX = tick.interpolate({ inputRange: [0, 1], outputRange: [side, 0] });

  return (
    <View
      className={styles.box({
        className,
        flat: checked || indeterminate || invalid || disabled,
        invalid,
        size,
      })}
      {...props}
    >
      <Animated.View
        className={styles.fill()}
        pointerEvents="none"
        style={{ opacity: fill }}
        testID="checkbox-fill"
      >
        <Animated.View
          style={{
            height: side,
            overflow: 'hidden',
            transform: [{ translateX: clipX }],
            width: side,
          }}
          testID="checkbox-check"
        >
          <Animated.View
            className={styles.tick()}
            style={{ height: side, transform: [{ translateX: contentX }], width: side }}
          >
            <View className={styles.check({ className: indicatorClassName, size })} />
          </Animated.View>
        </Animated.View>
      </Animated.View>
      <Pop visible={indeterminate}>
        <View className={styles.minus({ className: indicatorClassName, size })} />
      </Pop>
    </View>
  );
}
