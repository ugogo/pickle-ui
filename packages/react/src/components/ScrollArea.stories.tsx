import type { Meta, StoryObj } from '@storybook/react-vite';

import { DirectionProvider } from '@base-ui/react/direction-provider';

import { Button } from './Button';
import { Story } from './helpers/Story';
import { ScrollArea } from './ScrollArea';
import { Text } from './Text';

const meta = {
  component: ScrollArea,
  title: 'components/ScrollArea',
} satisfies Meta<typeof ScrollArea>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const releases = Array.from({ length: 18 }, (_, index) => ({
  date: `Jun ${20 - index}`,
  version: `0.${18 - index}.0`,
}));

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
      <Story.Section title="Both axes">
        <ScrollArea
          className="border-border h-44 w-full rounded-md border"
          contentClassName="w-max p-4"
          orientation="both"
        >
          <div className="grid grid-cols-8 gap-3">
            {Array.from({ length: 24 }, (_, index) => (
              <div
                className="bg-muted flex h-20 w-32 items-center justify-center rounded-md"
                key={index}
              >
                <Text as="span">Item {index + 1}</Text>
              </div>
            ))}
          </div>
        </ScrollArea>
      </Story.Section>

      <Story.Section title="Right to left">
        <DirectionProvider direction="rtl">
          <div dir="rtl">
            <Releases />
          </div>
        </DirectionProvider>
      </Story.Section>
    </Story.Layout>
  ),
};
