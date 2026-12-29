import type { Meta, StoryObj } from '@storybook/react-vite';

import * as React from 'react';

import { colorFormats } from '../../lib/color';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { ColorPicker } from './ColorPicker';

const meta = {
  component: ColorPicker,
  subcomponents: {
    'ColorPicker.AlphaSlider': ColorPicker.AlphaSlider,
    'ColorPicker.Area': ColorPicker.Area,
    'ColorPicker.Content': ColorPicker.Content,
    'ColorPicker.EyeDropper': ColorPicker.EyeDropper,
    'ColorPicker.FormatSelect': ColorPicker.FormatSelect,
    'ColorPicker.HueSlider': ColorPicker.HueSlider,
    'ColorPicker.Input': ColorPicker.Input,
    'ColorPicker.Swatch': ColorPicker.Swatch,
    'ColorPicker.Trigger': ColorPicker.Trigger,
  },
  title: 'Forms/ColorPicker',
} satisfies Meta<typeof ColorPicker>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const PICKER_ROWS = [
  { key: 'hex', label: 'HEX' },
  { key: 'rgb', label: 'RGB' },
  { key: 'hsl', label: 'HSL' },
  { key: 'hsb', label: 'HSB' },
  { description: 'Keyboard focus on the area thumb, in HEX', key: 'focus', label: 'Focus' },
  { key: 'readOnly', label: 'Read-only' },
  { key: 'disabled', label: 'Disabled' },
];

const PICKER_COLUMNS = [
  { key: 'popover', label: 'Popover' },
  { description: 'inline', key: 'inline', label: 'Inline' },
];

function ColorPickerMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const pickerProps = {
    defaultFormat: colorFormats.find((format) => format === row.key),
    defaultValue: '#3b82f6',
    disabled: row.key === 'disabled',
    readOnly: row.key === 'readOnly',
  };

  return (
    // Targeted by `Review`'s pseudo-states parameter.
    <div
      className={column.key === 'popover' ? 'w-full' : undefined}
      data-pseudo-focus={row.key === 'focus' || undefined}
    >
      {column.key === 'inline' ? (
        <ColorPicker {...pickerProps} inline>
          <ColorPicker.Content className="border-border rounded-md border">
            <PickerControls />
          </ColorPicker.Content>
        </ColorPicker>
      ) : (
        <Story.Frame className="flex h-96 items-start justify-center pt-4">
          {(container) => (
            <ColorPicker {...pickerProps} modal={false} open>
              <ColorPicker.Trigger className="w-52 justify-start gap-2" variant="outline">
                <ColorPicker.Swatch className="size-5" />
                Pick a color
              </ColorPicker.Trigger>
              <ColorPicker.Content
                className="min-w-85"
                initialFocus={false}
                portalProps={{ container }}
              >
                <PickerControls />
              </ColorPicker.Content>
            </ColorPicker>
          )}
        </Story.Frame>
      )}
    </div>
  );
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

export const Default: StoryDefinition = {
  render: () => (
    <ColorPicker defaultValue="#3b82f6">
      <ColorPicker.Trigger aria-label="Brand color" size="icon" variant="outline">
        <ColorPicker.Swatch className="size-5" />
      </ColorPicker.Trigger>
      <ColorPicker.Content>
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
      </ColorPicker.Content>
    </ColorPicker>
  ),
};

/** `onValueChange` reports the color as text in the current format: `#16a34a`, or `#16a34a80`. */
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

export const Review: StoryDefinition = {
  parameters: {
    layout: 'fullscreen',
    pseudo: { focusVisible: ['[data-pseudo-focus] [data-slot=color-picker-area-thumb]'] },
  },
  render: () => (
    <Story.Layout className="max-w-6xl" title="ColorPicker">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={ColorPickerMatrixCell}
          cellWidth="24rem"
          columns={PICKER_COLUMNS}
          rows={PICKER_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
