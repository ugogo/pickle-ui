import type { ComponentProps, CSSProperties } from 'react';

import { Slider as SliderPrimitive } from '@base-ui/react/slider';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { SliderLabelIdsContext, SliderRangeRoot, SliderRangeThumb } from '../helpers/SliderRange';

const slider = tv({
  slots: {
    base: 'data-[orientation=horizontal]:w-full',
    control: [
      'flex touch-none items-center select-none',
      'data-disabled:pointer-events-none data-disabled:opacity-disabled',
      'data-[orientation=horizontal]:w-full data-[orientation=horizontal]:min-w-44',
      'data-[orientation=horizontal]:py-3',
      'data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44',
      'data-[orientation=vertical]:flex-col data-[orientation=vertical]:justify-center',
      'data-[orientation=vertical]:px-3',
    ],
    indicator: 'bg-primary rounded-full',
    label: 'text-sm font-medium data-disabled:opacity-disabled',
    mark: 'flex w-0 flex-col items-center justify-center gap-2',
    markLabel: '',
    marks: [
      'text-muted-foreground mt-3 flex w-full items-center justify-between',
      // Half the thumb's width.
      'gap-1 px-2.25 text-xs',
      // They follow the slider, outside its root.
      '[[data-slot=slider][data-disabled]+&]:opacity-disabled',
    ],
    markTick: 'bg-muted-foreground/70 h-1 w-px',
    thumb: [
      'border-primary bg-background ring-ring/50 size-4.5',
      'rounded-full border-2 shadow-sm transition-shadow',
      'before:absolute before:-inset-2.5 before:content-[""]',
      // 44px, from the 14px inside its border.
      'pointer-coarse:before:-inset-3.75',
      'hover:ring-5',
      'has-focus-visible:focus-outline',
      'data-dragging:ring-5',
    ],
    track: [
      'bg-control grow rounded-full',
      'data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full',
      'data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5',
    ],
    value: 'text-foreground text-sm tabular-nums data-disabled:opacity-disabled',
  },
  variants: {
    hasLabel: {
      false: { markLabel: 'opacity-0', markTick: 'h-0.5' },
    },
  },
});

const styles = slider();

type SliderLabelProps = SliderPrimitive.Label.Props;

type SliderMarksProps = ComponentProps<'div'> & {
  labelInterval?: number;
  max?: number;
  min?: number;
  step?: number;
};

type SliderProps = SliderPrimitive.Root.Props & {
  /** Class overrides per part, keyed by the suffix of its `data-slot`. */
  classNames?: Partial<Record<'control' | 'indicator' | 'thumb' | 'track', string>>;
  getAriaLabel?: SliderPrimitive.Thumb.Props['getAriaLabel'];
  getAriaValueText?: SliderPrimitive.Thumb.Props['getAriaValueText'];
  /** Draws the filled track. `false` for a custom one, as in the color picker. Defaults to `true`. */
  indicator?: boolean;
  trackStyle?: CSSProperties;
};

type SliderValueProps = SliderPrimitive.Value.Props;

function getThumbEnd(index: number, count: number) {
  if (index === 0) return 'minimum';

  return index === count - 1 ? 'maximum' : String(index + 1);
}

/** Keeps the consumer's `render`, whose function form gets the slider's state. */
function renderRangeRoot(render: SliderProps['render']): SliderProps['render'] {
  if (typeof render !== 'function') return <SliderRangeRoot render={render} />;

  return (rootProps, state) => (
    <SliderLabelIdsContext value={rootProps['aria-labelledby']}>
      {render(rootProps, state)}
    </SliderLabelIdsContext>
  );
}

function SliderLabel({ className, ...props }: SliderLabelProps) {
  return (
    <SliderPrimitive.Label
      className={cn(styles.label(), className)}
      data-slot="slider-label"
      {...props}
    />
  );
}

function SliderMarks({
  className,
  labelInterval = 1,
  max = 100,
  min = 0,
  step = 1,
  ...props
}: SliderMarksProps) {
  const tickCount = Math.floor(trimFloat((max - min) / step)) + 1;
  const ticks = Array.from({ length: tickCount }, (_, index) => trimFloat(min + index * step));

  return (
    <div aria-hidden className={cn(styles.marks(), className)} data-slot="slider-marks" {...props}>
      {ticks.map((tick, index) => {
        const hasLabel = index % labelInterval === 0;

        return (
          <span className={styles.mark()} key={tick}>
            <span className={styles.markTick({ hasLabel })} />
            <span className={styles.markLabel({ hasLabel })}>{tick}</span>
          </span>
        );
      })}
    </div>
  );
}

function SliderRoot({
  'aria-describedby': ariaDescribedBy,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  children,
  className,
  classNames,
  defaultValue,
  getAriaLabel,
  getAriaValueText,
  indicator = true,
  render,
  trackStyle,
  value,
  ...props
}: SliderProps) {
  const resolved = value ?? defaultValue;
  const thumbCount = Array.isArray(resolved) ? resolved.length : 1;
  const isRange = thumbCount > 1;
  // Named by the text of another element, which only the client can look up.
  const isRangeLabelled = isRange && !ariaLabel && !getAriaLabel;

  return (
    <SliderPrimitive.Root
      aria-labelledby={ariaLabelledBy}
      className={cn(styles.base(), className)}
      data-slot="slider"
      defaultValue={defaultValue}
      render={isRangeLabelled ? renderRangeRoot(render) : render}
      thumbAlignment="edge"
      value={value}
      {...props}
    >
      {children}
      <SliderPrimitive.Control
        className={cn(styles.control(), classNames?.control)}
        data-slot="slider-control"
      >
        <SliderPrimitive.Track
          className={cn(styles.track(), classNames?.track)}
          data-slot="slider-track"
          style={trackStyle}
        >
          {indicator ? (
            <SliderPrimitive.Indicator
              className={cn(styles.indicator(), classNames?.indicator)}
              data-slot="slider-indicator"
            />
          ) : null}
          {Array.from({ length: thumbCount }, (_, index) => {
            const end = getThumbEnd(index, thumbCount);
            const thumbProps = {
              'aria-describedby': ariaDescribedBy,
              className: cn(styles.thumb(), classNames?.thumb),
              'data-slot': 'slider-thumb',
              getAriaValueText,
              index,
            };

            if (isRangeLabelled) {
              return <SliderRangeThumb end={end} key={String(index)} {...thumbProps} />;
            }

            return (
              <SliderPrimitive.Thumb
                // A string, not a function: a Server Component can't pass one to Base UI.
                aria-label={ariaLabel && isRange ? `${ariaLabel} ${end}` : ariaLabel}
                aria-labelledby={getAriaLabel ? undefined : ariaLabelledBy}
                getAriaLabel={getAriaLabel}
                key={String(index)}
                {...thumbProps}
              />
            );
          })}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

function SliderValue({ className, ...props }: SliderValueProps) {
  return (
    <SliderPrimitive.Value
      className={cn(styles.value(), className)}
      data-slot="slider-value"
      {...props}
    />
  );
}

/** Drops the noise of float math: `3 * 0.1` is 0.30000000000000004. */
function trimFloat(value: number) {
  return Number(value.toFixed(10));
}

/** Picks a number, or a range, along a track. */
const Slider = Object.assign(SliderRoot, {
  Label: SliderLabel,
  Marks: SliderMarks,
  Value: SliderValue,
});

export { Slider };
export type { SliderLabelProps, SliderMarksProps, SliderProps, SliderValueProps };
