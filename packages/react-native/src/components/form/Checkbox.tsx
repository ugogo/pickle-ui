import { checkboxStyles } from '@pickle-ui/core/styles/checkbox';
import { Animated, Pressable, View } from 'react-native';

import { cn } from '../../lib/cn';
import { tv } from '../../lib/tv';
import { field } from '../helpers/field';
import { useAnimatedTo } from '../helpers/motion';
import { Pop } from '../helpers/Pop';
import { useControllableState } from '../helpers/useControllableState';
import { FormLabel } from './FormLabel';

// Same box sizes as `Checkbox` in @pickle-ui/react. The web draws Tabler's check and minus icons.
// Without SVG, the check is the bottom and right borders of a rotated box, and the minus a bar.
// Right-to-left swaps the side borders but not the rotation, so the check stays `ltr`.
const checkbox = tv({
  extend: checkboxStyles,
  slots: {
    check: 'border-primary-foreground -mt-px rotate-45 [direction:ltr]',
    minus: 'bg-foreground rounded-full',
    tick: 'items-center justify-center',
  },
  variants: {
    invalid: {
      // The fill leaves the error's border uncovered, and follows its inner corners.
      true: {
        base: 'border-destructive shadow-none',
        indicator: 'inset-0 rounded-[calc(var(--radius-xs)-1px)]',
      },
    },
    size: {
      md: {
        check: 'h-[9px] w-[5px] border-b-[1.5px] border-r-[1.5px]',
        minus: 'h-[1.5px] w-2',
      },
      sm: {
        check: 'h-[7px] w-[4px] border-b-[1.25px] border-r-[1.25px]',
        minus: 'h-[1.25px] w-1.5',
      },
    },
  },
});

const styles = checkbox();
const fieldSlots = field();

// Stretches the box to a 44pt touch target, vertically only when a label already widens it.
const boxHitSlop = { md: 13, sm: 15 } as const;
// The label's line makes the row 20pt high at both sizes.
const fieldHitSlop = { bottom: 12, top: 12 } as const;

// The square the check is drawn in, wiped from left to right.
const tickSize = { md: 12, sm: 10 } as const;

export type CheckboxProps = Omit<
  React.ComponentProps<typeof Pressable>,
  'children' | 'disabled'
> & {
  checked?: boolean;
  /** Class overrides for the row around the box and label, the check and the label. */
  classNames?: Partial<Record<'field' | 'indicator' | 'label', string>>;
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
 * A checkbox, like the web `Checkbox`. Give it a `label`, or an
 * `accessibilityLabel` when visible text elsewhere names it.
 */
export function Checkbox({
  checked,
  className,
  classNames,
  defaultChecked = false,
  disabled = false,
  indeterminate = false,
  invalid = false,
  label,
  onCheckedChange,
  onPress,
  size = 'md',
  ...props
}: CheckboxProps) {
  const [isChecked, setChecked] = useControllableState(checked, defaultChecked, onCheckedChange);
  const isLabelled = Boolean(label);

  return (
    <Pressable
      aria-checked={indeterminate ? 'mixed' : isChecked}
      className={cn(
        fieldSlots.controlRow({ labelled: isLabelled }),
        isLabelled && classNames?.field,
      )}
      disabled={disabled}
      hitSlop={isLabelled ? fieldHitSlop : boxHitSlop[size]}
      onPress={(event) => {
        onPress?.(event);
        setChecked(!isChecked);
      }}
      role="checkbox"
      {...props}
    >
      <CheckboxBox
        checked={isChecked}
        className={className}
        classNames={classNames}
        disabled={disabled}
        indeterminate={indeterminate}
        invalid={invalid}
        labelled={isLabelled}
        size={size}
      />
      {isLabelled ? (
        <FormLabel className={cn(fieldSlots.controlRowLabel(), classNames?.label)}>
          {label}
        </FormLabel>
      ) : null}
    </Pressable>
  );
}

/** The animated box of a `Checkbox`, which `CheckboxCards.Indicator` draws too. */
export function CheckboxBox({
  checked,
  className,
  classNames,
  disabled,
  indeterminate,
  invalid,
  labelled = false,
  size,
  ...props
}: Omit<React.ComponentProps<typeof View>, 'children'> & {
  checked: boolean;
  classNames?: Partial<Record<'indicator', string>>;
  disabled: boolean;
  indeterminate: boolean;
  invalid: boolean;
  labelled?: boolean;
  size: 'md' | 'sm';
}) {
  const isFilled = checked && !indeterminate;
  // The fill fades like the web indicator, and the check is revealed once the fill shows. Once
  // the fill has faded out, the check hides again, so it draws on the next check.
  const fill = useAnimatedTo({ duration: 'short', toValue: isFilled ? 1 : 0 });
  const tick = useAnimatedTo(
    isFilled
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
      className={cn(
        styles.base({ checked: isFilled, disabled, invalid, labelled, size }),
        className,
      )}
      {...props}
    >
      <Animated.View
        className={styles.indicator({ invalid })}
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
            <View className={cn(styles.check({ size }), classNames?.indicator)} />
          </Animated.View>
        </Animated.View>
      </Animated.View>
      <Pop visible={indeterminate}>
        <View className={cn(styles.minus({ size }), classNames?.indicator)} />
      </Pop>
    </View>
  );
}
