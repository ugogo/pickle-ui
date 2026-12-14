import type { Meta, StoryObj } from '@storybook/react-vite';

import { DirectionProvider } from '@base-ui/react/direction-provider';

import { Story } from './helpers/Story';
import { ScrollArea } from './ScrollArea';
import { Text } from './Text';

const meta = {
  component: ScrollArea,
  parameters: { layout: 'fullscreen' },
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

export const All: StoryDefinition = {
  render: () => (
    <Story.Layout className="max-w-5xl" title="ScrollArea">
      <Story.Section title="Vertical">
        <Releases />
      </Story.Section>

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
