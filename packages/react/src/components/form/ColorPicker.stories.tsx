import type { Meta, StoryObj } from '@storybook/react-vite';

import * as React from 'react';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { ColorPicker } from './ColorPicker';

const meta = {
  component: ColorPicker,
  title: 'components/Form/ColorPicker',
} satisfies Meta<typeof ColorPicker>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const FORMAT_COLUMNS = [
  { key: 'hex', label: 'HEX' },
  { key: 'rgb', label: 'RGB' },
  { key: 'hsl', label: 'HSL' },
  { key: 'hsb', label: 'HSB' },
];

const MODE_ROWS = [
  { description: 'Controlled by value', key: 'popover', label: 'Popover' },
  { key: 'inline', label: 'Inline' },
  { description: 'Opens, but edits nothing', key: 'readOnly', label: 'Read-only' },
  { key: 'disabled', label: 'Disabled' },
];

type ColorFormat = 'hex' | 'hsb' | 'hsl' | 'rgb';

function ColorPickerMatrixCell({ column, row }: ComponentMatrixCellProps) {
  return <PickerPreview format={column.key} mode={row.key} />;
}

function formatColor(hex: string, format: ColorFormat) {
  const [r, g, b] =
    hex
      .replace('#', '')
      .match(/.{2}/g)
      ?.map((channel) => Number.parseInt(channel, 16)) ?? [];

  if (r === undefined || g === undefined || b === undefined) {
    return hex;
  }

  if (format === 'rgb') {
    return `rgb(${r}, ${g}, ${b})`;
  }

  const max = Math.max(r, g, b) / 255;
  const min = Math.min(r, g, b) / 255;
  const diff = max - min;
  const lightness = (max + min) / 2;
  const saturation =
    diff === 0 ? 0 : diff / (format === 'hsl' ? 1 - Math.abs(2 * lightness - 1) : max);
  const hue =
    diff === 0
      ? 0
      : max === r / 255
        ? ((g / 255 - b / 255) / diff) % 6
        : max === g / 255
          ? (b / 255 - r / 255) / diff + 2
          : (r / 255 - g / 255) / diff + 4;
  const degrees = Math.round((hue < 0 ? hue + 6 : hue) * 60);

  if (format === 'hsl') {
    return `hsl(${degrees}, ${Math.round(saturation * 100)}%, ${Math.round(lightness * 100)}%)`;
  }

  if (format === 'hsb') {
    return `hsb(${degrees}, ${Math.round(saturation * 100)}%, ${Math.round(max * 100)}%)`;
  }

  return hex;
}

function PickerControls() {
  return (
    <>
      <ColorPicker.Area />
      <div className="flex items-center gap-2">
        <ColorPicker.EyeDropper />
        <div className="w-full">
          <ColorPicker.HueSlider />
          <ColorPicker.AlphaSlider />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <ColorPicker.FormatSelect />
        <ColorPicker.Input />
      </div>
    </>
  );
}

function PickerPreview({ format, mode }: { format: string; mode: string }) {
  const initialColor = mode === 'disabled' ? '#94a3b8' : '#3b82f6';
  const colorFormat = format as ColorFormat;
  const [color, setColor] = React.useState(() => formatColor(initialColor, colorFormat));

  if (mode === 'inline') {
    return (
      <div className="flex flex-col gap-3">
        <ColorPicker
          defaultFormat={colorFormat}
          defaultValue={initialColor}
          inline
          onValueChange={setColor}
        >
          <ColorPicker.Content className="border-border rounded-md border">
            <PickerControls />
          </ColorPicker.Content>
        </ColorPicker>
      </div>
    );
  }

  return (
    <ColorPicker
      defaultFormat={colorFormat}
      disabled={mode === 'disabled'}
      onValueChange={setColor}
      readOnly={mode === 'readOnly'}
      value={color}
    >
      <ColorPicker.Trigger className="w-52 justify-start gap-2" variant="outline">
        <ColorPicker.Swatch className="size-5" />
        <span className="font-mono">{color}</span>
      </ColorPicker.Trigger>
      <ColorPicker.Content>
        <PickerControls />
      </ColorPicker.Content>
    </ColorPicker>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <ColorPicker defaultValue="#3b82f6">
      <ColorPicker.Trigger aria-label="Brand color" size="icon" variant="outline">
        <ColorPicker.Swatch className="size-5" />
      </ColorPicker.Trigger>
      <ColorPicker.Content>
        <ColorPicker.Area />
        <div className="flex items-center gap-2">
          <ColorPicker.EyeDropper aria-label="Pick from screen" />
          <div className="w-full">
            <ColorPicker.HueSlider />
            <ColorPicker.AlphaSlider />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ColorPicker.FormatSelect />
          <ColorPicker.Input />
        </div>
      </ColorPicker.Content>
    </ColorPicker>
  ),
};

/** `onValueChange` reports the color as text in the current format. */
export const Controlled: StoryDefinition = {
  render: () => {
    const [color, setColor] = React.useState('#16a34a');

    return (
      <ColorPicker onValueChange={setColor} value={color}>
        <ColorPicker.Trigger className="w-52 justify-start gap-2 font-mono" variant="outline">
          <ColorPicker.Swatch className="size-5" />
          {color}
        </ColorPicker.Trigger>
        <ColorPicker.Content>
          <ColorPicker.Area />
          <ColorPicker.HueSlider />
          <div className="flex items-center gap-2">
            <ColorPicker.FormatSelect />
            <ColorPicker.Input withoutAlpha />
          </div>
        </ColorPicker.Content>
      </ColorPicker>
    );
  },
};

/** `inline` draws the content in place, with no trigger and no popover. */
export const Inline: StoryDefinition = {
  render: () => (
    <ColorPicker defaultValue="#3b82f6" inline>
      <ColorPicker.Content className="border-border rounded-md border">
        <ColorPicker.Area />
        <ColorPicker.HueSlider />
        <ColorPicker.AlphaSlider />
        <ColorPicker.Input />
      </ColorPicker.Content>
    </ColorPicker>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="ColorPicker">
      <Story.Section title="Presentation and formats">
        <Story.Matrix
          Cell={ColorPickerMatrixCell}
          cellClassName="min-h-32"
          cellWidth="minmax(14rem, 1fr)"
          columns={FORMAT_COLUMNS}
          rows={MODE_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
