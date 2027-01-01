'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { NumberField } from '@base-ui/react/number-field';
import { useRender } from '@base-ui/react/use-render';
import { IconColorPicker } from '@tabler/icons-react';
import * as React from 'react';

import {
  clamp,
  type ColorFormat,
  colorFormats,
  colorToString,
  hslToHsv,
  type HSLValue,
  hsvToHsl,
  parseColorString,
  rgbToHex,
  rgbToHex8,
} from '../../lib/color';
import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { Button } from '../button';
import { Popover, PopoverContent, PopoverTrigger } from '../popover';
import {
  type ColorPickerState,
  type ColorPickerStateProps,
  useColorPickerState,
} from './color-picker.state';
import { Input } from './input';
import { InputGroup, InputGroupInput } from './input-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { Slider } from './slider';

const colorPicker = tv({
  slots: {
    area: 'relative h-40 w-full shrink-0 cursor-crosshair touch-none rounded-sm border',
    areaLayer: 'absolute inset-0 rounded-sm',
    areaThumb: [
      'absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2',
      'border-white shadow-sm',
    ],
    // Room for three digits in each of the four channels, on a 320px screen too.
    channelInput: 'min-w-0 px-2',
    // 30px tall, the height of the slider: hue and alpha sit one above the other.
    channelThumb: 'pointer-coarse:before:-inset-y-2',
    channelTrack: '[--track-end:right] rtl:[--track-end:left]',
    content: 'flex w-85 max-w-full flex-col gap-4 p-4',
    hexInput: 'font-mono',
    input: 'tabular-nums',
    swatch: 'box-border size-8 shrink-0 rounded-sm border shadow-sm',
  },
  variants: {
    disabled: {
      true: { area: 'pointer-events-none opacity-disabled', swatch: 'opacity-disabled' },
    },
    readOnly: { true: { area: 'cursor-default' } },
  },
});

const styles = colorPicker();

const defaultFieldLabels = {
  alpha: 'Alpha transparency percentage',
  blue: 'Blue color component (0-255)',
  brightness: 'Brightness percentage (0-100)',
  green: 'Green color component (0-255)',
  hex: 'Hex color value',
  hue: 'Hue degree (0-360)',
  lightness: 'Lightness percentage (0-100)',
  red: 'Red color component (0-255)',
  saturation: 'Saturation percentage (0-100)',
};

type DivProps = useRender.ComponentProps<'div'>;

/**
 * @see https://gist.github.com/bkrmendy/f4582173f50fab209ddfef1377ab31e3
 */
interface EyeDropper {
  open: (options?: { signal?: AbortSignal }) => Promise<{ sRGBHex: string }>;
}

function getSliderValue(value: number | readonly number[]) {
  return Array.isArray(value) ? (value[0] ?? 0) : value;
}

declare global {
  interface Window {
    EyeDropper?: {
      new (): EyeDropper;
    };
  }
}

interface ChannelSliderProps extends ColorPickerChannelSliderProps {
  max: number;
  onChannelChange: (value: number) => void;
  trackStyle: React.CSSProperties;
  value: number;
}

interface ColorPickerContextValue extends ColorPickerState {
  disabled?: boolean;
  inline?: boolean;
  readOnly?: boolean;
}

/** The fields of `ColorPicker.Input`: the hex, or one per channel of the format. */
type ColorPickerField = keyof typeof defaultFieldLabels;

const ColorPickerContext = React.createContext<ColorPickerContextValue | null>(null);

type ColorPickerAreaProps = DivProps & {
  /** The thumb's value text. Defaults to "Saturation 50%, brightness 80%". */
  getAriaValueText?: (saturation: number, brightness: number) => string;
};

type ColorPickerChannelSliderProps = Omit<
  React.ComponentProps<typeof Slider>,
  'defaultValue' | 'indicator' | 'max' | 'min' | 'step' | 'trackStyle' | 'value'
>;

type ColorPickerContentProps = Omit<
  React.ComponentProps<typeof PopoverContent>,
  'className' | 'style'
> & {
  className?: string;
  style?: React.CSSProperties;
};

interface ColorPickerFormatSelectProps
  extends
    Omit<React.ComponentProps<typeof Select>, 'onValueChange' | 'value'>,
    Pick<React.ComponentProps<typeof SelectTrigger>, 'aria-label' | 'className'> {}

interface ColorPickerInputProps extends Omit<
  React.ComponentProps<typeof Input>,
  'className' | 'color' | 'onChange' | 'value'
> {
  className?: string;
  /** The accessible names of the fields, for an app in another language. */
  fieldLabels?: Partial<Record<ColorPickerField, string>>;
  withoutAlpha?: boolean;
}

interface ColorPickerProps
  extends
    ColorPickerStateProps,
    Omit<DivProps, 'defaultValue' | 'onValueChange'>,
    Pick<React.ComponentProps<typeof Popover>, 'defaultOpen' | 'modal' | 'open'> {
  disabled?: boolean;
  inline?: boolean;
  name?: string;
  onOpenChange?: (open: boolean) => void;
}

type ColorPickerTriggerProps = React.ComponentProps<typeof Button>;

interface NumberInputProps extends Omit<
  React.ComponentProps<typeof Input>,
  'defaultValue' | 'onChange' | 'onValueChange' | 'size' | 'value'
> {
  max: number;
  onValueChange: (value: number) => void;
  value: number;
}

/** One channel of a color, on a track painted with its colors. */
function ChannelSlider({
  classNames,
  disabled,
  onChannelChange,
  onValueChange,
  value,
  ...props
}: ChannelSliderProps) {
  const context = useColorPickerContext();

  return (
    <Slider
      {...props}
      classNames={{
        ...classNames,
        thumb: cn(styles.channelThumb(), classNames?.thumb),
        track: cn(styles.channelTrack(), classNames?.track),
      }}
      disabled={disabled || context.disabled}
      indicator={false}
      onValueChange={(nextValue, eventDetails) => {
        if (context.readOnly) return;

        onChannelChange(getSliderValue(nextValue));
        onValueChange?.(nextValue, eventDetails);
      }}
      step={1}
      value={[value]}
    />
  );
}

function ColorPicker({
  defaultFormat,
  defaultOpen,
  defaultValue,
  disabled,
  format,
  inline,
  modal,
  name,
  onFormatChange,
  onOpenChange,
  onValueChange,
  open,
  readOnly,
  render,
  value,
  ...props
}: ColorPickerProps) {
  const state = useColorPickerState({
    defaultFormat,
    defaultValue,
    format,
    onFormatChange,
    onValueChange,
    readOnly,
    value,
  });

  const root = useRender({
    defaultTagName: 'div',
    props: { 'data-slot': 'color-picker', ...props },
    render,
  });

  const content = (
    <>
      {root}
      {name && (
        <input disabled={disabled} name={name} type="hidden" value={rgbToHex8(state.color)} />
      )}
    </>
  );

  return (
    // react-doctor-disable-next-line react-doctor/jsx-no-constructed-context-values -- it changes with every color and with the app's inline callbacks, so a memo would not hold
    <ColorPickerContext value={{ ...state, disabled, inline, readOnly }}>
      {inline ? (
        content
      ) : (
        <Popover defaultOpen={defaultOpen} modal={modal} onOpenChange={onOpenChange} open={open}>
          {content}
        </Popover>
      )}
    </ColorPickerContext>
  );
}

function ColorPickerAlphaSlider(props: ColorPickerChannelSliderProps) {
  const { color, hsv, setHsv } = useColorPickerContext();

  const gradientColor = colorToString({ ...hsv, a: 1 }, 'rgb');

  return (
    <ChannelSlider
      aria-label="Alpha"
      data-slot="color-picker-alpha-slider"
      {...props}
      max={100}
      onChannelChange={(alpha) => setHsv({ ...hsv, a: alpha / 100 })}
      trackStyle={{
        backgroundImage: `linear-gradient(to var(--track-end), transparent, ${gradientColor}), linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)`,
        backgroundPosition: '0 0, 0 0, 0 4px, 4px -4px, -4px 0px',
        backgroundSize: 'auto, 8px 8px, 8px 8px, 8px 8px, 8px 8px',
      }}
      value={Math.round(color.a * 100)}
    />
  );
}

function ColorPickerArea({
  'aria-label': ariaLabel = 'Saturation and brightness',
  'aria-roledescription': ariaRoleDescription = '2D color area',
  className,
  getAriaValueText = (saturation, brightness) =>
    `Saturation ${saturation}%, brightness ${brightness}%`,
  onMouseDown,
  onPointerDown,
  onPointerMove,
  render,
  ...props
}: ColorPickerAreaProps) {
  const { disabled, hsv, readOnly, setHsv } = useColorPickerContext();
  const thumbRef = React.useRef<HTMLDivElement>(null);
  const saturation = Math.round(hsv.s);
  const brightness = Math.round(hsv.v);

  function moveBy(event: React.KeyboardEvent<HTMLDivElement>) {
    const step = event.shiftKey ? 10 : 1;
    const moves: Record<string, { s?: number; v?: number }> = {
      ArrowDown: { v: brightness - step },
      ArrowLeft: { s: saturation - step },
      ArrowRight: { s: saturation + step },
      ArrowUp: { v: brightness + step },
      End: { s: 100 },
      Home: { s: 0 },
      PageDown: { v: brightness - 10 },
      PageUp: { v: brightness + 10 },
    };
    const move = moves[event.key];

    if (!move) return;

    event.preventDefault();

    setHsv({
      ...hsv,
      s: clamp(move.s ?? saturation, 0, 100),
      v: clamp(move.v ?? brightness, 0, 100),
    });
  }

  function pickAt(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    const y = clamp(1 - (event.clientY - rect.top) / rect.height, 0, 1);

    setHsv({ ...hsv, s: Math.round(x * 100), v: Math.round(y * 100) });
  }

  return useRender({
    defaultTagName: 'div',
    props: {
      'data-slot': 'color-picker-area',
      ...props,
      children: (
        <>
          <div
            className={styles.areaLayer()}
            style={{
              background: `linear-gradient(to bottom, transparent, #000), linear-gradient(to right, #fff, transparent), hsl(${hsv.h} 100% 50%)`,
            }}
          />
          {/* One thumb for two values: the arrows, Home and End move the saturation across, the
              arrows and the page keys the brightness up. */}
          <div
            aria-disabled={disabled || undefined}
            aria-label={ariaLabel}
            aria-readonly={readOnly || undefined}
            aria-roledescription={ariaRoleDescription}
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={saturation}
            aria-valuetext={getAriaValueText(saturation, brightness)}
            className={styles.areaThumb()}
            data-slot="color-picker-area-thumb"
            onKeyDown={disabled ? undefined : moveBy}
            ref={thumbRef}
            role="slider"
            style={{
              left: `${hsv.s}%`,
              top: `${100 - hsv.v}%`,
            }}
            tabIndex={disabled ? undefined : 0}
          />
        </>
      ),
      className: cn(styles.area({ disabled, readOnly }), className),
      onMouseDown: (event: React.MouseEvent<HTMLDivElement>) => {
        onMouseDown?.(event);
        // It would move the focus from the thumb to the popup.
        event.preventDefault();
      },
      onPointerDown: (event: React.PointerEvent<HTMLDivElement>) => {
        if (disabled) return;
        onPointerDown?.(event);
        if (event.defaultPrevented) {
          // The browser captures a touch by itself, and the move handler reads the capture as a drag.
          event.currentTarget.releasePointerCapture(event.pointerId);
          return;
        }

        // Not the right button, which opens the browser's menu.
        if (event.button !== 0) return;

        // So the arrow keys go on from the color just picked.
        thumbRef.current?.focus({ preventScroll: true });
        // The browser releases the capture when the drag ends or is cancelled.
        event.currentTarget.setPointerCapture(event.pointerId);
        pickAt(event);
      },
      onPointerMove: (event: React.PointerEvent<HTMLDivElement>) => {
        onPointerMove?.(event);
        if (event.defaultPrevented) return;

        if (event.currentTarget.hasPointerCapture(event.pointerId)) pickAt(event);
      },
    },
    render,
  });
}

function ColorPickerContent({
  align,
  alignOffset,
  anchor,
  children,
  className,
  finalFocus,
  initialFocus,
  portalProps,
  render,
  side,
  sideOffset,
  ...props
}: ColorPickerContentProps) {
  const context = useColorPickerContext();
  const isInline = Boolean(context.inline);
  const inlineContent = useRender({
    defaultTagName: 'div',
    enabled: isInline,
    props: {
      'data-slot': 'color-picker-content',
      ...(props as React.ComponentProps<'div'>),
      children,
      className: cn(styles.content(), className),
    },
    render: render as undefined | useRender.RenderProp,
  });

  if (isInline) {
    return inlineContent;
  }

  return (
    <PopoverContent
      align={align}
      alignOffset={alignOffset}
      anchor={anchor}
      aria-label="Color picker"
      data-slot="color-picker-content"
      finalFocus={finalFocus}
      initialFocus={initialFocus}
      portalProps={portalProps}
      render={render}
      side={side}
      sideOffset={sideOffset}
      {...props}
      className={cn(styles.content(), className)}
    >
      {children}
    </PopoverContent>
  );
}

function ColorPickerEyeDropper({
  children,
  onClick,
  size = children ? 'md' : 'icon',
  variant = 'outline',
  ...props
}: React.ComponentProps<typeof Button>) {
  const context = useColorPickerContext();
  // Not read while rendering: the server has no `window`, and hydration expects its HTML.
  const EyeDropper = React.useSyncExternalStore(
    subscribeToNothing,
    () => window.EyeDropper,
    () => undefined,
  );

  if (!EyeDropper) return null;

  const pickFromScreen = async () => {
    try {
      const result = await new EyeDropper().open();
      const pickedColor = parseColorString(result.sRGBHex);

      if (pickedColor) {
        context.setColor({ ...pickedColor, a: context.color.a });
      }
    } catch (error) {
      // The user left with Escape.
      if (error instanceof DOMException && error.name === 'AbortError') return;

      console.warn('EyeDropper error:', error);
    }
  };

  return (
    <Button
      aria-label={children ? undefined : 'Pick from screen'}
      data-slot="color-picker-eye-dropper"
      {...props}
      disabled={props.disabled || context.disabled || context.readOnly}
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) void pickFromScreen();
      }}
      size={size}
      variant={variant}
    >
      {children ?? <Button.Icon icon={IconColorPicker} />}
    </Button>
  );
}

function ColorPickerFormatSelect({
  'aria-label': ariaLabel = 'Color format',
  className,
  disabled,
  ...props
}: ColorPickerFormatSelectProps) {
  const context = useColorPickerContext();

  return (
    <Select
      {...props}
      disabled={disabled || context.disabled}
      onValueChange={(value) => context.setFormat(value as ColorFormat)}
      readOnly={props.readOnly || context.readOnly}
      value={context.format}
    >
      <SelectTrigger
        aria-label={ariaLabel}
        // A select trigger fills its row; this one leaves the row to the channels.
        className={cn('w-fit shrink-0', className)}
        data-slot="color-picker-format-select-trigger"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {colorFormats.map((format) => (
          <SelectItem key={format} value={format}>
            {format.toUpperCase()}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function ColorPickerHueSlider(props: ColorPickerChannelSliderProps) {
  const { hsv, setHsv } = useColorPickerContext();

  return (
    <ChannelSlider
      aria-label="Hue"
      data-slot="color-picker-hue-slider"
      {...props}
      max={360}
      onChannelChange={(h) => setHsv({ ...hsv, h })}
      trackStyle={{
        background:
          'linear-gradient(to var(--track-end),#ff0000 0%,#ffff00 16.66%,#00ff00 33.33%,#00ffff 50%,#0000ff 66.66%,#ff00ff 83.33%,#ff0000 100%)',
      }}
      value={Math.round(hsv.h)}
    />
  );
}

function ColorPickerInput({
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  className,
  fieldLabels,
  id,
  withoutAlpha,
  ...props
}: ColorPickerInputProps) {
  const context = useColorPickerContext();
  const { color, format, hsv, setColor, setHsv } = context;
  const hsl = hsvToHsl(hsv);
  const labels = { ...defaultFieldLabels, ...fieldLabels };

  const fieldProps = {
    ...props,
    disabled: props.disabled || context.disabled,
    readOnly: props.readOnly || context.readOnly,
  };

  // They name the group of fields, or the hex when it is alone.
  const nameProps = { 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, id };
  const isHex = format === 'hex';
  const isHexAlone = isHex && withoutAlpha;

  function setHsl(nextHsl: HSLValue) {
    setHsv(hslToHsv(nextHsl, hsv.a));
  }

  return (
    <InputGroup
      className={cn(styles.input(), className)}
      data-slot="color-picker-input"
      {...(!isHexAlone && nameProps)}
    >
      {isHex && (
        <HexInput
          {...fieldProps}
          {...(isHexAlone && nameProps)}
          aria-label={(isHexAlone && ariaLabel) || labels.hex}
          withoutAlpha={withoutAlpha}
        />
      )}
      {format === 'rgb' && (
        <>
          <NumberInput
            aria-label={labels.red}
            {...fieldProps}
            max={255}
            onValueChange={(r) => setColor({ ...color, r })}
            value={color.r}
          />
          <NumberInput
            aria-label={labels.green}
            {...fieldProps}
            className="border-s"
            max={255}
            onValueChange={(g) => setColor({ ...color, g })}
            value={color.g}
          />
          <NumberInput
            aria-label={labels.blue}
            {...fieldProps}
            className="border-s"
            max={255}
            onValueChange={(b) => setColor({ ...color, b })}
            value={color.b}
          />
        </>
      )}
      {format === 'hsl' && (
        <>
          <NumberInput
            aria-label={labels.hue}
            {...fieldProps}
            max={360}
            onValueChange={(h) => setHsl({ ...hsl, h })}
            value={hsl.h}
          />
          <NumberInput
            aria-label={labels.saturation}
            {...fieldProps}
            className="border-s"
            max={100}
            onValueChange={(s) => setHsl({ ...hsl, s })}
            value={hsl.s}
          />
          <NumberInput
            aria-label={labels.lightness}
            {...fieldProps}
            className="border-s"
            max={100}
            onValueChange={(l) => setHsl({ ...hsl, l })}
            value={hsl.l}
          />
        </>
      )}
      {format === 'hsb' && (
        <>
          <NumberInput
            aria-label={labels.hue}
            {...fieldProps}
            max={360}
            onValueChange={(h) => setHsv({ ...hsv, h })}
            value={hsv.h}
          />
          <NumberInput
            aria-label={labels.saturation}
            {...fieldProps}
            className="border-s"
            max={100}
            onValueChange={(s) => setHsv({ ...hsv, s })}
            value={hsv.s}
          />
          <NumberInput
            aria-label={labels.brightness}
            {...fieldProps}
            className="border-s"
            max={100}
            onValueChange={(v) => setHsv({ ...hsv, v })}
            value={hsv.v}
          />
        </>
      )}
      {!withoutAlpha && (
        <NumberInput
          aria-label={labels.alpha}
          {...fieldProps}
          className="border-s"
          max={100}
          onValueChange={(alpha) => setHsv({ ...hsv, a: alpha / 100 })}
          placeholder="100"
          value={color.a * 100}
        />
      )}
    </InputGroup>
  );
}

function ColorPickerSwatch({ className, render, style, ...props }: DivProps) {
  const { color, disabled, format, hsv } = useColorPickerContext();

  const colorString = colorToString(hsv, 'rgb');

  return useRender({
    defaultTagName: 'div',
    props: {
      'aria-label': `Current color: ${colorToString(hsv, format)}`,
      'data-slot': 'color-picker-swatch',
      role: 'img',
      ...props,
      className: cn(styles.swatch({ disabled }), className),
      style: {
        ...(color.a < 1
          ? {
              background: `linear-gradient(${colorString}, ${colorString}), repeating-conic-gradient(#ccc 0% 25%, #fff 0% 50%) 0% 50% / 8px 8px`,
            }
          : { backgroundColor: colorString }),
        forcedColorAdjust: 'none',
        ...style,
      },
    },
    render,
  });
}

function ColorPickerTrigger({ disabled, render, ...props }: ColorPickerTriggerProps) {
  const context = useColorPickerContext();

  const isDisabled = disabled || context.disabled;

  return (
    <PopoverTrigger
      data-slot="color-picker-trigger"
      disabled={isDisabled}
      render={<Button render={render} />}
      {...props}
    />
  );
}

function HexInput({
  onBlur,
  withoutAlpha,
  ...props
}: Omit<ColorPickerInputProps, 'className' | 'fieldLabels'>) {
  const { color, setColor } = useColorPickerContext();
  // The text typed, kept until the focus leaves: "#16" is not a color yet. And the alpha from
  // before it, for a text without one: "#16a34a" passes through "#16a3", which has one.
  const [draft, setDraft] = React.useState<null | { alpha: number; text: string }>(null);

  const hex = rgbToHex(color);
  const draftColor = draft && parseColorString(draft.text);
  // A draft that is a color shows only while it is the picker's color: an edit the app ignored
  // shows the app's value.
  const text = draft && (!draftColor || rgbToHex(draftColor) === hex) ? draft.text : hex;

  return (
    <InputGroupInput
      {...props}
      className={styles.hexInput()}
      onBlur={(event) => {
        setDraft(null);
        onBlur?.(event);
      }}
      onChange={(event) => {
        const alpha = draft?.alpha ?? color.a;
        const parsedColor = parseColorString(event.target.value, alpha);

        setDraft({ alpha, text: event.target.value });

        if (parsedColor) {
          setColor(withoutAlpha ? { ...parsedColor, a: color.a } : parsedColor);
        }
      }}
      placeholder="#000000"
      value={text}
    />
  );
}

/**
 * One channel of a color, a whole number from 0 to `max`. It can be emptied while typing:
 * the channel keeps its value and shows it again when the field loses focus.
 */
function NumberInput({
  className,
  disabled,
  max,
  onValueChange,
  readOnly,
  value,
  ...props
}: NumberInputProps) {
  return (
    <NumberField.Root
      disabled={disabled}
      max={max}
      min={0}
      onValueChange={(number) => {
        if (number !== null) {
          onValueChange(number);
        }
      }}
      readOnly={readOnly}
      render={({ children }) => <>{children}</>}
      step={1}
      value={Math.round(value)}
    >
      <NumberField.Input
        render={({ onChange, ...inputProps }: React.ComponentProps<'input'>) => (
          <InputGroupInput
            placeholder="0"
            // Merged, so a consumer's handlers run along with NumberField's.
            {...mergeProps(inputProps, props)}
            className={cn(styles.channelInput(), className)}
            nativeInput
            // A read-only field takes no text, even from an `input` event a script sends.
            onChange={readOnly ? undefined : onChange}
          />
        )}
      />
    </NumberField.Root>
  );
}

function subscribeToNothing() {
  return () => {};
}

function useColorPickerContext() {
  const context = React.use(ColorPickerContext);
  if (!context) {
    throw new Error('ColorPicker parts must be rendered inside <ColorPicker>.');
  }
  return context;
}

export {
  ColorPicker,
  ColorPickerAlphaSlider,
  ColorPickerArea,
  type ColorPickerAreaProps,
  ColorPickerContent,
  ColorPickerEyeDropper,
  ColorPickerFormatSelect,
  ColorPickerHueSlider,
  ColorPickerInput,
  type ColorPickerProps,
  ColorPickerSwatch,
  ColorPickerTrigger,
};
