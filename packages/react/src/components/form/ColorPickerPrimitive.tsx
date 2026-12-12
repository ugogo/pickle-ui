'use client';

import { useDirection } from '@base-ui/react/direction-provider';
import { useRender } from '@base-ui/react/use-render';
import { IconColorPicker } from '@tabler/icons-react';
import * as React from 'react';

import { useAsRef } from '../../hooks/use-as-ref';
import { useIsomorphicLayoutEffect } from '../../hooks/use-isomorphic-layout-effect';
import {
  type ColorFormat,
  colorFormats,
  colorToString,
  hexToRgb,
  hsvToRgb,
  parseChannel,
  parseColorString,
  rgbToHex,
} from '../../lib/color';
import { useComposedRefs } from '../../lib/compose-refs';
import { cn } from '../../lib/utils';
import { VisuallyHiddenInput } from '../_internal/VisuallyHiddenInput';
import { Button } from '../Button';
import { Popover, PopoverContent, PopoverTrigger } from '../Popover';
import {
  alphaChannel,
  type ColorChannel,
  colorChannels,
  type ColorPickerState,
  type ColorPickerStore,
  createColorPickerStore,
} from './color-picker-state';
import { Input } from './Input';
import { InputGroup, InputGroupInput } from './InputGroup';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './Select';
import { Slider } from './Slider';

const ROOT_NAME = 'ColorPicker';
const ROOT_IMPL_NAME = 'ColorPickerImpl';
const TRIGGER_NAME = 'ColorPickerTrigger';
const CONTENT_NAME = 'ColorPickerContent';
const AREA_NAME = 'ColorPickerArea';
const HUE_SLIDER_NAME = 'ColorPickerHueSlider';
const ALPHA_SLIDER_NAME = 'ColorPickerAlphaSlider';
const SWATCH_NAME = 'ColorPickerSwatch';
const EYE_DROPPER_NAME = 'ColorPickerEyeDropper';
const FORMAT_SELECT_NAME = 'ColorPickerFormatSelect';
const INPUT_NAME = 'ColorPickerInput';

type AreaElement = React.ComponentRef<typeof ColorPickerArea>;

type DivProps = useRender.ComponentProps<'div'>;

/**
 * @see https://gist.github.com/bkrmendy/f4582173f50fab209ddfef1377ab31e3
 */
interface EyeDropper {
  open: (options?: { signal?: AbortSignal }) => Promise<{ sRGBHex: string }>;
}

type RootElement = React.ComponentRef<typeof ColorPicker>;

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

type Direction = 'ltr' | 'rtl';

const StoreContext = React.createContext<ColorPickerStore | null>(null);

interface ChannelInputProps extends FieldProps {
  channel: ColorChannel;
}

interface ColorPickerContextValue {
  dir: Direction;
  disabled?: boolean;
  inline?: boolean;
  readOnly?: boolean;
  required?: boolean;
}

type FieldProps = Omit<React.ComponentProps<typeof Input>, 'onChange' | 'value'>;

interface HexInputProps extends FieldProps {
  grouped?: boolean;
}

function ChannelInput(props: ChannelInputProps) {
  const { channel, ...inputProps } = props;

  const store = useStoreContext(INPUT_NAME);
  const value = useStore(channel.read);

  return (
    <InputGroupInput
      aria-label={channel.label}
      {...inputProps}
      className="w-14"
      inputMode="numeric"
      max={channel.max}
      min="0"
      onChange={(event) => {
        const next = parseChannel(event.target.value, channel.max);

        if (next !== null) {
          channel.write(store, next);
        }
      }}
      pattern="[0-9]*"
      placeholder={channel.placeholder}
      value={value}
    />
  );
}

function useStore<U>(selector: (state: ColorPickerState) => U): U {
  const store = useStoreContext('useStore');

  const getSnapshot = React.useCallback(() => selector(store.getState()), [store, selector]);

  return React.useSyncExternalStore(store.subscribe, getSnapshot, getSnapshot);
}

function useStoreContext(consumerName: string) {
  const context = React.useContext(StoreContext);
  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${ROOT_NAME}\``);
  }
  return context;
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

type ColorPickerImplProps = Omit<
  ColorPickerProps,
  | 'defaultFormat'
  | 'defaultValue'
  | 'format'
  | 'onFormatChange'
  | 'onOpenChange'
  | 'onValueChange'
  | 'open'
  | 'value'
>;

interface ColorPickerInputProps extends Omit<
  React.ComponentProps<typeof Input>,
  'className' | 'color' | 'onChange' | 'value'
> {
  className?: string;
  withoutAlpha?: boolean;
}

interface ColorPickerProps
  extends
    Omit<DivProps, 'onValueChange'>,
    Pick<React.ComponentProps<typeof Popover>, 'defaultOpen' | 'modal' | 'open'> {
  defaultFormat?: ColorFormat;
  defaultValue?: string;
  dir?: Direction;
  disabled?: boolean;
  format?: ColorFormat;
  inline?: boolean;
  name?: string;
  onFormatChange?: (format: ColorFormat) => void;
  onOpenChange?: (open: boolean) => void;
  onValueChange?: (value: string) => void;
  readOnly?: boolean;
  required?: boolean;
  value?: string;
}

type ColorPickerTriggerProps = React.ComponentProps<typeof Button>;

function ColorPicker(props: ColorPickerProps) {
  const {
    defaultFormat = 'hex',
    defaultOpen,
    defaultValue = '#000000',
    format: formatProp,
    onFormatChange,
    onOpenChange,
    onValueChange,
    open: openProp,
    readOnly,
    value: valueProp,
    ...implProps
  } = props;

  const storeProps = { onFormatChange, onOpenChange, onValueChange, readOnly };

  const [store] = React.useState(() =>
    createColorPickerStore(
      {
        format: formatProp ?? defaultFormat,
        open: openProp ?? defaultOpen ?? false,
        value: valueProp ?? defaultValue,
      },
      storeProps,
    ),
  );

  useIsomorphicLayoutEffect(() => {
    store.setProps(storeProps);
  });

  useIsomorphicLayoutEffect(() => {
    if (valueProp !== undefined) {
      store.setString(valueProp, { emit: false });
    }
  }, [store, valueProp]);

  useIsomorphicLayoutEffect(() => {
    if (formatProp !== undefined) {
      store.setFormat(formatProp, { emit: false });
    }
  }, [store, formatProp]);

  useIsomorphicLayoutEffect(() => {
    if (openProp !== undefined) {
      store.setOpen(openProp, { emit: false });
    }
  }, [store, openProp]);

  return (
    <StoreContext.Provider value={store}>
      <ColorPickerImpl {...implProps} defaultOpen={defaultOpen} readOnly={readOnly} />
    </StoreContext.Provider>
  );
}

function ColorPickerAlphaSlider(props: React.ComponentProps<typeof Slider>) {
  const { className, ...sliderProps } = props;

  const context = useColorPickerContext(ALPHA_SLIDER_NAME);
  const store = useStoreContext(ALPHA_SLIDER_NAME);

  const color = useStore((state) => state.color);

  const gradientColor = `rgb(${color.r}, ${color.g}, ${color.b})`;

  return (
    <Slider
      data-slot="color-picker-alpha-slider"
      {...sliderProps}
      className={className}
      disabled={context.disabled}
      indicator={false}
      max={100}
      onValueChange={(value) => store.setAlpha(getSliderValue(value) / 100)}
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
  const {
    className,
    onPointerDown: onPointerDownProp,
    onPointerMove: onPointerMoveProp,
    onPointerUp: onPointerUpProp,
    ref,
    render,
    ...areaProps
  } = props;

  const propsRef = useAsRef({
    onPointerDown: onPointerDownProp,
    onPointerMove: onPointerMoveProp,
    onPointerUp: onPointerUpProp,
  });

  const context = useColorPickerContext(AREA_NAME);
  const store = useStoreContext(AREA_NAME);

  const hsv = useStore((state) => state.hsv);

  const isDraggingRef = React.useRef(false);
  const areaRef = React.useRef<HTMLDivElement>(null);
  const composedRef = useComposedRefs(ref, areaRef);

  const updateColorFromPosition = React.useCallback(
    (clientX: number, clientY: number) => {
      if (!areaRef.current) return;

      const rect = areaRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, 1 - (clientY - rect.top) / rect.height));

      store.setHsv({ s: Math.round(x * 100), v: Math.round(y * 100) });
    },
    [store],
  );

  const onPointerDown = React.useCallback(
    (event: React.PointerEvent<AreaElement>) => {
      if (context.disabled || context.readOnly) return;
      propsRef.current.onPointerDown?.(event);
      if (event.defaultPrevented) return;

      isDraggingRef.current = true;
      areaRef.current?.setPointerCapture(event.pointerId);
      updateColorFromPosition(event.clientX, event.clientY);
    },
    [context.disabled, context.readOnly, updateColorFromPosition, propsRef],
  );

  const onPointerMove = React.useCallback(
    (event: React.PointerEvent<AreaElement>) => {
      propsRef.current.onPointerMove?.(event);
      if (event.defaultPrevented) return;

      if (isDraggingRef.current) {
        updateColorFromPosition(event.clientX, event.clientY);
      }
    },
    [updateColorFromPosition, propsRef],
  );

  const onPointerUp = React.useCallback(
    (event: React.PointerEvent<AreaElement>) => {
      propsRef.current.onPointerUp?.(event);
      if (event.defaultPrevented) return;

      isDraggingRef.current = false;
      areaRef.current?.releasePointerCapture(event.pointerId);
    },
    [propsRef],
  );

  const backgroundHue = hsvToRgb({ a: 1, h: hsv.h, s: 100, v: 100 });

  return useRender({
    defaultTagName: 'div',
    props: {
      'data-slot': 'color-picker-area',
      ...areaProps,
      children: (
        <>
          <div className="absolute inset-0 overflow-hidden rounded-sm">
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: `rgb(${backgroundHue.r}, ${backgroundHue.g}, ${backgroundHue.b})`,
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to right, #fff, transparent)',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to bottom, transparent, #000)',
              }}
            />
          </div>
          <div
            className={cn(
              'absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2',
              'border-white shadow-sm',
            )}
            style={{
              left: `${hsv.s}%`,
              top: `${100 - hsv.v}%`,
            }}
          />
        </>
      ),
      className: cn(
        'relative h-40 w-full cursor-crosshair touch-none rounded-sm border',
        context.disabled && 'pointer-events-none opacity-50',
        context.readOnly && 'cursor-default',
        className,
      ),
      onPointerDown,
      onPointerMove,
      onPointerUp,
    },
    ref: composedRef,
    render,
  });
}

function ColorPickerContent(props: ColorPickerContentProps) {
  const { align, children, className, render, side, sideOffset, ...popoverContentProps } = props;

  const context = useColorPickerContext(CONTENT_NAME);
  const inlineContent = useRender({
    defaultTagName: 'div',
    enabled: Boolean(context.inline),
    props: {
      'data-slot': 'color-picker-content',
      ...(popoverContentProps as React.ComponentProps<'div'>),
      children,
      className: cn('flex w-[340px] flex-col gap-4 p-4', className),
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
      className={cn('flex w-[340px] flex-col gap-4 p-4', className)}
    >
      {children}
    </PopoverContent>
  );
}

function ColorPickerEyeDropper(props: React.ComponentProps<typeof Button>) {
  const { children, disabled, size: sizeProp, ...buttonProps } = props;

  const context = useColorPickerContext(EYE_DROPPER_NAME);
  const store = useStoreContext(EYE_DROPPER_NAME);

  const isDisabled = disabled || context.disabled;

  const onEyeDropper = React.useCallback(async () => {
    if (!window.EyeDropper || context.readOnly) return;

    try {
      const eyeDropper = new window.EyeDropper();
      const result = await eyeDropper.open();

      if (result.sRGBHex) {
        store.setRgb(hexToRgb(result.sRGBHex));
      }
    } catch (error) {
      console.warn('EyeDropper error:', error);
    }
  }, [context.readOnly, store]);

  const hasEyeDropper = typeof window !== 'undefined' && !!window.EyeDropper;

  if (!hasEyeDropper) return null;

  return (
    <Button
      data-slot="color-picker-eye-dropper"
      {...buttonProps}
      // Read-only keeps the button focusable, which `disabled` would not.
      {...(context.readOnly && { 'aria-disabled': true })}
      disabled={isDisabled}
      onClick={onEyeDropper}
      size={sizeProp}
      variant="outline"
    >
      {children ?? <IconColorPicker />}
    </Button>
  );
}

function ColorPickerFormatSelect(props: ColorPickerFormatSelectProps) {
  const { className, disabled, readOnly, ...selectProps } = props;

  const context = useColorPickerContext(FORMAT_SELECT_NAME);
  const store = useStoreContext(FORMAT_SELECT_NAME);
  const isDisabled = disabled || context.disabled;

  const format = useStore((state) => state.format);

  return (
    <Select
      data-slot="color-picker-format-select"
      {...selectProps}
      disabled={isDisabled}
      onValueChange={(value) => store.setFormat(value as ColorFormat)}
      readOnly={readOnly || context.readOnly}
      value={format}
    >
      <SelectTrigger className={cn(className)} data-slot="color-picker-format-select-trigger">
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

  const context = useColorPickerContext(HUE_SLIDER_NAME);
  const store = useStoreContext(HUE_SLIDER_NAME);

  const hue = useStore((state) => state.hsv.h);

  return (
    <Slider
      data-slot="color-picker-hue-slider"
      {...sliderProps}
      className={className}
      disabled={context.disabled}
      indicator={false}
      max={360}
      onValueChange={(value) => store.setHue(getSliderValue(value))}
      step={1}
      trackStyle={{
        background:
          'linear-gradient(to right,#ff0000 0%,#ffff00 16.66%,#00ff00 33.33%,#00ffff 50%,#0000ff 66.66%,#ff00ff 83.33%,#ff0000 100%)',
      }}
      value={[hue]}
    />
  );
}

function ColorPickerImpl(props: ColorPickerImplProps) {
  const {
    defaultOpen,
    dir: dirProp,
    disabled,
    inline,
    modal,
    name,
    readOnly,
    ref,
    render,
    required,
    ...rootProps
  } = props;

  const store = useStoreContext(ROOT_IMPL_NAME);

  const contextDir = useDirection();
  const dir = dirProp ?? contextDir;

  const [formTrigger, setFormTrigger] = React.useState<null | RootElement>(null);
  const composedRef = useComposedRefs(ref, (node) => setFormTrigger(node));
  const isFormControl = formTrigger ? !!formTrigger.closest('form') : true;

  const contextValue = React.useMemo<ColorPickerContextValue>(
    () => ({
      dir,
      disabled,
      inline,
      readOnly,
      required,
    }),
    [dir, disabled, inline, readOnly, required],
  );

  const value = useStore((state) => rgbToHex(state.color));
  const open = useStore((state) => state.open);

  const root = useRender({
    defaultTagName: 'div',
    props: rootProps,
    ref: composedRef,
    render,
  });

  const content = (
    <>
      {root}
      {isFormControl && (
        <VisuallyHiddenInput
          control={formTrigger}
          disabled={disabled}
          name={name}
          readOnly={readOnly}
          required={required}
          type="hidden"
          value={value}
        />
      )}
    </>
  );

  return (
    <ColorPickerContext.Provider value={contextValue}>
      {inline ? (
        content
      ) : (
        <Popover
          defaultOpen={defaultOpen}
          modal={modal}
          onOpenChange={(nextOpen) => store.setOpen(nextOpen)}
          open={open}
        >
          {content}
        </Popover>
      )}
    </ColorPickerContext.Provider>
  );
}

function ColorPickerInput(props: ColorPickerInputProps) {
  const { className, disabled, readOnly, withoutAlpha, ...inputProps } = props;

  const context = useColorPickerContext(INPUT_NAME);
  const format = useStore((state) => state.format);

  const fieldProps = {
    ...inputProps,
    disabled: disabled || context.disabled,
    readOnly: readOnly || context.readOnly,
  };

  if (format === 'hex' && withoutAlpha) {
    return <HexInput {...fieldProps} className={cn('font-mono', className)} />;
  }

  const channels = withoutAlpha ? colorChannels[format] : [...colorChannels[format], alphaChannel];

  return (
    <InputGroup className={cn('tabular-nums', className)}>
      {format === 'hex' && <HexInput {...fieldProps} className="flex-1 font-mono" grouped />}
      {channels.map((channel) => (
        <ChannelInput channel={channel} key={channel.label} {...fieldProps} />
      ))}
    </InputGroup>
  );
}

function ColorPickerSwatch(props: DivProps) {
  const { className, render, ...swatchProps } = props;

  const context = useColorPickerContext(SWATCH_NAME);

  const color = useStore((state) => state.color);
  const format = useStore((state) => state.format);

  const backgroundStyle = React.useMemo(() => {
    if (!color) {
      return {
        background:
          'linear-gradient(to bottom right, transparent calc(50% - 1px), hsl(var(--destructive)) calc(50% - 1px) calc(50% + 1px), transparent calc(50% + 1px)) no-repeat',
      };
    }

    const colorString = `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`;

    if (color.a < 1) {
      return {
        background: `linear-gradient(${colorString}, ${colorString}), repeating-conic-gradient(#ccc 0% 25%, #fff 0% 50%) 0% 50% / 8px 8px`,
      };
    }

    return {
      backgroundColor: colorString,
    };
  }, [color]);

  const ariaLabel = !color ? 'No color selected' : `Current color: ${colorToString(color, format)}`;

  return useRender({
    defaultTagName: 'div',
    props: {
      'aria-label': ariaLabel,
      'data-slot': 'color-picker-swatch',
      role: 'img',
      ...swatchProps,
      className: cn(
        'box-border size-8 shrink-0 rounded-sm border shadow-sm',
        context.disabled && 'opacity-50',
        className,
      ),
      style: {
        ...backgroundStyle,
        forcedColorAdjust: 'none',
      },
    },
    render,
  });
}

function ColorPickerTrigger(props: ColorPickerTriggerProps) {
  const { disabled, render, ...triggerProps } = props;

  const context = useColorPickerContext(TRIGGER_NAME);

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

function HexInput(props: HexInputProps) {
  const { grouped, ...inputProps } = props;

  const store = useStoreContext(INPUT_NAME);
  const value = useStore((state) => rgbToHex(state.color));

  const Field = grouped ? InputGroupInput : Input;

  return (
    <Field
      aria-label="Hex color value"
      {...inputProps}
      onChange={(event) => {
        const rgb = parseColorString(event.target.value);

        if (rgb) {
          store.setRgb(rgb);
        }
      }}
      placeholder="#000000"
      value={value}
    />
  );
}

function useColorPickerContext(consumerName: string) {
  const context = React.useContext(ColorPickerContext);
  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${ROOT_NAME}\``);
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
