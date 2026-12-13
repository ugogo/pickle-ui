'use client';

import { useRender } from '@base-ui/react/use-render';
import { IconColorPicker } from '@tabler/icons-react';
import * as React from 'react';

import {
  type ColorFormat,
  colorFormats,
  colorToString,
  hexToRgb,
  hslToRgb,
  hsvToRgb,
  parseColorString,
  rgbToHex,
  rgbToHsl,
} from '../../lib/color';
import { tv } from '../../lib/tv';
import { Button } from '../Button';
import { Popover, PopoverContent, PopoverTrigger } from '../Popover';
import {
  type ColorPickerState,
  type ColorPickerStateProps,
  useColorPickerState,
} from './ColorPicker.state';
import { Input } from './Input';
import { InputGroup, InputGroupInput } from './InputGroup';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './Select';
import { Slider } from './Slider';

const colorPicker = tv({
  slots: {
    area: 'relative h-40 w-full cursor-crosshair touch-none rounded-sm border',
    areaClip: 'absolute inset-0 overflow-hidden rounded-sm',
    areaLayer: 'absolute inset-0',
    areaThumb: [
      'absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2',
      'border-white shadow-sm',
    ],
    content: 'flex w-[340px] flex-col gap-4 p-4',
    hexInput: 'font-mono',
    input: 'tabular-nums',
    swatch: 'box-border size-8 shrink-0 rounded-sm border shadow-sm',
  },
  variants: {
    disabled: {
      true: { area: 'pointer-events-none opacity-50', swatch: 'opacity-50' },
    },
  },
});

const styles = colorPicker();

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

interface ColorPickerContextValue extends ColorPickerState {
  disabled?: boolean;
  inline?: boolean;
  readOnly?: boolean;
}

const ColorPickerContext = React.createContext<ColorPickerContextValue | null>(null);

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
    Pick<React.ComponentProps<typeof SelectTrigger>, 'className'> {}

interface ColorPickerInputProps extends Omit<
  React.ComponentProps<typeof Input>,
  'className' | 'color' | 'onChange' | 'value'
> {
  className?: string;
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
  'onChange' | 'onValueChange' | 'value'
> {
  max: number;
  onValueChange: (value: number) => void;
  value: number;
}

function ColorPicker(props: ColorPickerProps) {
  const {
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
    ...rootProps
  } = props;

  const state = useColorPickerState({
    defaultFormat,
    defaultValue,
    format,
    onFormatChange,
    onValueChange,
    readOnly,
    value,
  });

  const root = useRender({ defaultTagName: 'div', props: rootProps, render });

  const content = (
    <>
      {root}
      {name && (
        <input disabled={disabled} name={name} type="hidden" value={rgbToHex(state.color)} />
      )}
    </>
  );

  return (
    // react-doctor-disable-next-line react-doctor/jsx-no-constructed-context-values -- it changes with every color and with the app's inline callbacks, so a memo would not hold
    <ColorPickerContext.Provider value={{ ...state, disabled, inline, readOnly }}>
      {inline ? (
        content
      ) : (
        <Popover defaultOpen={defaultOpen} modal={modal} onOpenChange={onOpenChange} open={open}>
          {content}
        </Popover>
      )}
    </ColorPickerContext.Provider>
  );
}

function ColorPickerAlphaSlider(props: React.ComponentProps<typeof Slider>) {
  const { className, ...sliderProps } = props;

  const { color, disabled, hsv, setHsv } = useColorPickerContext();

  const gradientColor = `rgb(${color.r}, ${color.g}, ${color.b})`;

  return (
    <Slider
      data-slot="color-picker-alpha-slider"
      {...sliderProps}
      className={className}
      disabled={disabled}
      indicator={false}
      max={100}
      onValueChange={(value) => setHsv({ ...hsv, a: getSliderValue(value) / 100 })}
      step={1}
      trackStyle={{
        backgroundImage: `linear-gradient(to right, transparent, ${gradientColor}), linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)`,
        backgroundPosition: '0 0, 0 0, 0 4px, 4px -4px, -4px 0px',
        backgroundSize: 'auto, 8px 8px, 8px 8px, 8px 8px, 8px 8px',
      }}
      value={[Math.round(color.a * 100)]}
    />
  );
}

function ColorPickerArea(props: DivProps) {
  const { className, onPointerDown, onPointerMove, render, ...areaProps } = props;

  const { disabled, hsv, setHsv } = useColorPickerContext();

  function pickAt(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, 1 - (event.clientY - rect.top) / rect.height));

    setHsv({ ...hsv, s: Math.round(x * 100), v: Math.round(y * 100) });
  }

  const backgroundHue = hsvToRgb({ a: 1, h: hsv.h, s: 100, v: 100 });

  return useRender({
    defaultTagName: 'div',
    props: {
      'data-slot': 'color-picker-area',
      ...areaProps,
      children: (
        <>
          <div className={styles.areaClip()}>
            <div
              className={styles.areaLayer()}
              style={{
                backgroundColor: `rgb(${backgroundHue.r}, ${backgroundHue.g}, ${backgroundHue.b})`,
              }}
            />
            <div
              className={styles.areaLayer()}
              style={{
                background: 'linear-gradient(to right, #fff, transparent)',
              }}
            />
            <div
              className={styles.areaLayer()}
              style={{
                background: 'linear-gradient(to bottom, transparent, #000)',
              }}
            />
          </div>
          <div
            className={styles.areaThumb()}
            style={{
              left: `${hsv.s}%`,
              top: `${100 - hsv.v}%`,
            }}
          />
        </>
      ),
      className: styles.area({ className, disabled }),
      onPointerDown: (event: React.PointerEvent<HTMLDivElement>) => {
        if (disabled) return;
        onPointerDown?.(event);
        if (event.defaultPrevented) {
          // The browser captures a touch by itself, and the move handler reads the capture as a drag.
          event.currentTarget.releasePointerCapture(event.pointerId);
          return;
        }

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

function ColorPickerContent(props: ColorPickerContentProps) {
  const { align, children, className, render, side, sideOffset, ...popoverContentProps } = props;

  const context = useColorPickerContext();
  const inlineContent = useRender({
    defaultTagName: 'div',
    enabled: Boolean(context.inline),
    props: {
      'data-slot': 'color-picker-content',
      ...(popoverContentProps as React.ComponentProps<'div'>),
      children,
      className: styles.content({ className }),
    },
    render: render as undefined | useRender.RenderProp,
  });

  if (context.inline) {
    return inlineContent;
  }

  return (
    <PopoverContent
      align={align}
      data-slot="color-picker-content"
      render={render}
      side={side}
      sideOffset={sideOffset}
      {...popoverContentProps}
      className={styles.content({ className })}
    >
      {children}
    </PopoverContent>
  );
}

function ColorPickerEyeDropper(props: React.ComponentProps<typeof Button>) {
  const { children, disabled, size: sizeProp, ...buttonProps } = props;

  const context = useColorPickerContext();

  const onEyeDropper = async () => {
    if (!window.EyeDropper) return;

    try {
      const eyeDropper = new window.EyeDropper();
      const result = await eyeDropper.open();

      if (result.sRGBHex) {
        context.setColor(hexToRgb(result.sRGBHex, context.color.a));
      }
    } catch (error) {
      console.warn('EyeDropper error:', error);
    }
  };

  const hasEyeDropper = typeof window !== 'undefined' && !!window.EyeDropper;

  if (!hasEyeDropper) return null;

  return (
    <Button
      data-slot="color-picker-eye-dropper"
      {...buttonProps}
      disabled={disabled || context.disabled || context.readOnly}
      onClick={onEyeDropper}
      size={sizeProp}
      variant="outline"
    >
      {children ?? <IconColorPicker />}
    </Button>
  );
}

function ColorPickerFormatSelect(props: ColorPickerFormatSelectProps) {
  const { className, disabled, ...selectProps } = props;

  const context = useColorPickerContext();

  return (
    <Select
      data-slot="color-picker-format-select"
      {...selectProps}
      disabled={disabled || context.disabled}
      onValueChange={(value) => context.setFormat(value as ColorFormat)}
      readOnly={selectProps.readOnly || context.readOnly}
      value={context.format}
    >
      <SelectTrigger className={className} data-slot="color-picker-format-select-trigger">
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

function ColorPickerHueSlider(props: React.ComponentProps<typeof Slider>) {
  const { className, ...sliderProps } = props;

  const { disabled, hsv, setHsv } = useColorPickerContext();

  return (
    <Slider
      data-slot="color-picker-hue-slider"
      {...sliderProps}
      className={className}
      disabled={disabled}
      indicator={false}
      max={360}
      onValueChange={(value) => setHsv({ ...hsv, h: getSliderValue(value) })}
      step={1}
      trackStyle={{
        background:
          'linear-gradient(to right,#ff0000 0%,#ffff00 16.66%,#00ff00 33.33%,#00ffff 50%,#0000ff 66.66%,#ff00ff 83.33%,#ff0000 100%)',
      }}
      value={[Math.round(hsv.h)]}
    />
  );
}

function ColorPickerInput(props: ColorPickerInputProps) {
  const { className, withoutAlpha, ...inputProps } = props;

  const context = useColorPickerContext();
  const { color, format, hsv, setColor, setHsv } = context;

  const hsl = rgbToHsl(color);
  const fieldProps = {
    ...inputProps,
    disabled: inputProps.disabled || context.disabled,
    readOnly: inputProps.readOnly || context.readOnly,
  };

  return (
    <InputGroup className={styles.input({ className })}>
      {format === 'hex' && (
        <InputGroupInput
          aria-label="Hex color value"
          {...fieldProps}
          className={styles.hexInput()}
          onChange={(event) => {
            const parsedColor = parseColorString(event.target.value);

            if (parsedColor) {
              setColor({ ...parsedColor, a: color.a });
            }
          }}
          placeholder="#000000"
          value={rgbToHex(color)}
        />
      )}
      {format === 'rgb' && (
        <>
          <NumberInput
            aria-label="Red color component (0-255)"
            {...fieldProps}
            max={255}
            onValueChange={(r) => setColor({ ...color, r })}
            value={color.r}
          />
          <NumberInput
            aria-label="Green color component (0-255)"
            {...fieldProps}
            max={255}
            onValueChange={(g) => setColor({ ...color, g })}
            value={color.g}
          />
          <NumberInput
            aria-label="Blue color component (0-255)"
            {...fieldProps}
            max={255}
            onValueChange={(b) => setColor({ ...color, b })}
            value={color.b}
          />
        </>
      )}
      {format === 'hsl' && (
        <>
          <NumberInput
            aria-label="Hue degree (0-360)"
            {...fieldProps}
            max={360}
            onValueChange={(h) => setColor(hslToRgb({ ...hsl, h }, color.a))}
            value={hsl.h}
          />
          <NumberInput
            aria-label="Saturation percentage (0-100)"
            {...fieldProps}
            max={100}
            onValueChange={(s) => setColor(hslToRgb({ ...hsl, s }, color.a))}
            value={hsl.s}
          />
          <NumberInput
            aria-label="Lightness percentage (0-100)"
            {...fieldProps}
            max={100}
            onValueChange={(l) => setColor(hslToRgb({ ...hsl, l }, color.a))}
            value={hsl.l}
          />
        </>
      )}
      {format === 'hsb' && (
        <>
          <NumberInput
            aria-label="Hue degree (0-360)"
            {...fieldProps}
            max={360}
            onValueChange={(h) => setHsv({ ...hsv, h })}
            value={hsv.h}
          />
          <NumberInput
            aria-label="Saturation percentage (0-100)"
            {...fieldProps}
            max={100}
            onValueChange={(s) => setHsv({ ...hsv, s })}
            value={hsv.s}
          />
          <NumberInput
            aria-label="Brightness percentage (0-100)"
            {...fieldProps}
            max={100}
            onValueChange={(v) => setHsv({ ...hsv, v })}
            value={hsv.v}
          />
        </>
      )}
      {!withoutAlpha && (
        <NumberInput
          aria-label="Alpha transparency percentage"
          {...fieldProps}
          max={100}
          onValueChange={(alpha) => setHsv({ ...hsv, a: alpha / 100 })}
          placeholder="100"
          value={color.a * 100}
        />
      )}
    </InputGroup>
  );
}

function ColorPickerSwatch(props: DivProps) {
  const { className, render, ...swatchProps } = props;

  const { color, disabled, format, hsv } = useColorPickerContext();

  const colorString = `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`;

  return useRender({
    defaultTagName: 'div',
    props: {
      'aria-label': `Current color: ${colorToString(hsv, format)}`,
      'data-slot': 'color-picker-swatch',
      role: 'img',
      ...swatchProps,
      className: styles.swatch({ className, disabled }),
      style: {
        ...(color.a < 1
          ? {
              background: `linear-gradient(${colorString}, ${colorString}), repeating-conic-gradient(#ccc 0% 25%, #fff 0% 50%) 0% 50% / 8px 8px`,
            }
          : { backgroundColor: colorString }),
        forcedColorAdjust: 'none',
      },
    },
    render,
  });
}

function ColorPickerTrigger(props: ColorPickerTriggerProps) {
  const { disabled, render, ...triggerProps } = props;

  const context = useColorPickerContext();

  const isDisabled = disabled || context.disabled;

  return (
    <PopoverTrigger
      data-slot="color-picker-trigger"
      disabled={isDisabled}
      render={<Button render={render} />}
      {...triggerProps}
    />
  );
}

/** One channel of a color. It shows a whole number and ignores text outside 0 to `max`. */
function NumberInput({ max, onValueChange, value, ...props }: NumberInputProps) {
  return (
    <InputGroupInput
      placeholder="0"
      {...props}
      inputMode="numeric"
      max={max}
      min="0"
      onChange={(event) => {
        const number = Number.parseInt(event.target.value, 10);

        if (number >= 0 && number <= max) {
          onValueChange(number);
        }
      }}
      pattern="[0-9]*"
      value={Math.round(value)}
    />
  );
}

function useColorPickerContext() {
  const context = React.useContext(ColorPickerContext);
  if (!context) {
    throw new Error('ColorPicker parts must be rendered inside <ColorPicker>.');
  }
  return context;
}

export {
  ColorPicker,
  ColorPickerAlphaSlider,
  ColorPickerArea,
  ColorPickerContent,
  ColorPickerEyeDropper,
  ColorPickerFormatSelect,
  ColorPickerHueSlider,
  ColorPickerInput,
  type ColorPickerProps,
  ColorPickerSwatch,
  ColorPickerTrigger,
};
