import type { Meta, StoryObj } from '@storybook/react-vite';

import { DirectionProvider } from '@base-ui/react/direction-provider';

import { cn } from '../lib/utils';
import { Button } from './Button';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { ScrollArea, type ScrollAreaProps } from './ScrollArea';
import { Text } from './Text';

const meta = {
  component: ScrollArea,
  title: 'components/ScrollArea',
} satisfies Meta<typeof ScrollArea>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const ORIENTATION_COLUMNS = [
  { description: 'The default', key: 'vertical', label: 'Vertical' },
  { description: 'Content sized with w-max', key: 'horizontal', label: 'Horizontal' },
  { description: 'Adds the corner', key: 'both', label: 'Both' },
];

const CONTENT_ROWS = [
  { description: 'Scrollbars drawn without hovering', key: 'overflows', label: 'Overflows' },
  { description: 'No scrollbar is rendered', key: 'fits', label: 'Fits' },
];

const CONTENT_CLASS_NAMES: Record<string, string> = {
  both: 'grid w-max grid-flow-col grid-rows-3 gap-2 p-3',
  horizontal: 'flex w-max gap-2 p-3',
  vertical: 'grid gap-2 p-3',
};

const releases = Array.from({ length: 18 }, (_, index) => ({
  date: `Jun ${20 - index}`,
  version: `0.${18 - index}.0`,
}));

function OrientationCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <ScrollArea
      className={cn(
        'border-border h-32 w-48 rounded-md border',
        // Scrollbars only show on hover or while scrolling.
        '*:data-[slot=scroll-area-scrollbar]:opacity-100',
      )}
      contentClassName={row.key === 'fits' ? 'p-3' : CONTENT_CLASS_NAMES[column.key]}
      orientation={column.key as ScrollAreaProps['orientation']}
    >
      {Array.from({ length: row.key === 'fits' ? 1 : 12 }, (_, index) => (
        <div className="bg-muted flex h-10 w-24 items-center justify-center rounded-md" key={index}>
          <Text as="span">Item {index + 1}</Text>
        </div>
      ))}
    </ScrollArea>
  );
}

function Releases() {
  return (
    <ScrollArea
      className="border-border h-72 w-80 rounded-md border"
      contentClassName="p-4 pe-6 pb-0"
    >
      <Text as="h3" className="mb-3" variant="h4">
        Releases
      </Text>
      <Text className="mb-3 truncate" tone="muted">
        A truncated line ends with an ellipsis instead of widening the area that scrolls.
      </Text>
      {releases.map((release) => (
        <div className="border-border flex justify-between border-t py-3" key={release.version}>
          <Text as="span">{release.version}</Text>
          <Text as="span" tone="muted">
            {release.date}
          </Text>
        </div>
      ))}
    </ScrollArea>
  );
}

export const Default: StoryDefinition = {
  render: () => {
    const versions = ['0.9.0', '0.8.0', '0.7.0', '0.6.0', '0.5.0', '0.4.0', '0.3.0', '0.2.0'];

    return (
      <ScrollArea className="h-72 w-80 rounded-md border" contentClassName="p-4 pe-6 pb-0">
        <Text className="mb-3" variant="h4">
          Releases
        </Text>
        {versions.map((version, index) => (
          <div className="flex justify-between border-t py-3" key={version}>
            <Text as="span">{version}</Text>
            <Text as="span" tone="muted">
              Jun {20 - index}
            </Text>
          </div>
        ))}
      </ScrollArea>
    );
  },
};

/** `contentClassName="w-max"` lets the content grow past the viewport. */
export const Horizontal: StoryDefinition = {
  render: () => (
    <ScrollArea
      className="w-80 rounded-md border"
      contentClassName="flex w-max gap-2 p-3"
      orientation="horizontal"
    >
      {['All', 'Vegetarian', 'Under 30 minutes', 'Batch cooking', 'Gluten free', 'Dessert'].map(
        (filter) => (
          <Button key={filter} size="sm" variant="outline">
            {filter}
          </Button>
        ),
      )}
    </ScrollArea>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="ScrollArea">
      <Story.Section title="Orientations">
        <Story.Matrix Cell={OrientationCell} columns={ORIENTATION_COLUMNS} rows={CONTENT_ROWS} />
      </Story.Section>

      <Story.Section title="Edge cases">
        <div className="grid gap-10">
          <div className="grid gap-3">
            <Text tone="muted" variant="small">
              Right to left: the scrollbar moves to the left edge
            </Text>
            <DirectionProvider direction="rtl">
              <div dir="rtl">
                <Releases />
              </div>
            </DirectionProvider>
          </div>
        </div>
      </Story.Section>
    </Story.Layout>
  ),
};
