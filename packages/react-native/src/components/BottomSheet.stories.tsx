import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import { z } from 'zod/v4';

import { BottomSheet } from './BottomSheet';
import { Form } from './form/Form';
import { Input } from './form/Input';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Text } from './Text';

const meta = {
  component: BottomSheet,
  subcomponents: {
    'BottomSheet.Close': BottomSheet.Close,
    'BottomSheet.Content': BottomSheet.Content,
    'BottomSheet.Description': BottomSheet.Description,
    'BottomSheet.Footer': BottomSheet.Footer,
    'BottomSheet.Header': BottomSheet.Header,
    'BottomSheet.Panel': BottomSheet.Panel,
    'BottomSheet.Title': BottomSheet.Title,
    'BottomSheet.Trigger': BottomSheet.Trigger,
  },
  title: 'Overlays/BottomSheet',
} satisfies Meta<typeof BottomSheet>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

// Native only: one snap point sets the sheet's height. On the web a sheet fits
// its content, so that matrix compares contents.
const SNAP_POINT_COLUMNS: {
  description: string;
  key: string;
  label: string;
  snapPoints: number[];
}[] = [
  {
    description: 'Half the screen; the panel scrolls',
    key: 'half',
    label: '[0.5]',
    snapPoints: [0.5],
  },
  {
    description: 'The panel fills the sheet, the footer stays at its foot',
    key: 'tall',
    label: '[0.9]',
    snapPoints: [0.9],
  },
  {
    description: 'A height in points',
    key: 'height',
    label: '[360]',
    snapPoints: [360],
  },
];

const ACTIVITY = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  label: `Deployment #${240 - index}`,
}));

const SHEET_ROWS = [
  {
    description: 'Drag down to close',
    key: 'default',
    label: 'Default',
  },
];

/** A header, a long scrolling panel and a footer. */
function ActivityContent() {
  return (
    <>
      <BottomSheet.Header>
        <BottomSheet.Title>Activity</BottomSheet.Title>
        <BottomSheet.Description>The last 24 deployments.</BottomSheet.Description>
      </BottomSheet.Header>
      <BottomSheet.Panel contentContainerClassName="gap-2">
        {ACTIVITY.map(({ id, label }) => (
          <View className="border-border rounded-lg border px-3 py-2" key={id}>
            <Text>{label}</Text>
          </View>
        ))}
      </BottomSheet.Panel>
      <BottomSheet.Footer>
        <BottomSheet.Close variant="outline">Close</BottomSheet.Close>
      </BottomSheet.Footer>
    </>
  );
}

function SnapPointsCell({ column }: ComponentMatrixCellProps) {
  const { snapPoints } = SNAP_POINT_COLUMNS.find(({ key }) => key === column.key) ?? {};

  return (
    <BottomSheet snapPoints={snapPoints}>
      <BottomSheet.Trigger className="self-start" variant="outline">
        Open
      </BottomSheet.Trigger>
      <BottomSheet.Content>
        <ActivityContent />
      </BottomSheet.Content>
    </BottomSheet>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <BottomSheet>
      <BottomSheet.Trigger className="self-start" variant="outline">
        Share
      </BottomSheet.Trigger>
      <BottomSheet.Content>
        <BottomSheet.Header>
          <BottomSheet.Title>Share link</BottomSheet.Title>
          <BottomSheet.Description>
            Anyone with the link can view this project.
          </BottomSheet.Description>
        </BottomSheet.Header>
        <BottomSheet.Panel>
          <Input accessibilityLabel="Link" editable={false} value="https://pickle-ui.dev/p/8f2a" />
        </BottomSheet.Panel>
        <BottomSheet.Footer>
          <BottomSheet.Close>Done</BottomSheet.Close>
        </BottomSheet.Footer>
      </BottomSheet.Content>
    </BottomSheet>
  ),
};

/**
 * Opens at half height and drags up to 90%. List `snapPoints` from the lowest
 * to the highest: up to 1 is a fraction of the screen's height, a larger one a
 * height in points.
 */
export const SnapPoints: StoryDefinition = {
  render: () => (
    <BottomSheet snapPoints={[0.5, 0.9]}>
      <BottomSheet.Trigger className="self-start" variant="outline">
        Activity
      </BottomSheet.Trigger>
      <BottomSheet.Content>
        <BottomSheet.Header>
          <BottomSheet.Title>Activity</BottomSheet.Title>
          <BottomSheet.Description>Drag up to see all 24 deployments.</BottomSheet.Description>
        </BottomSheet.Header>
        <BottomSheet.Panel contentContainerClassName="gap-2">
          {Array.from({ length: 24 }, (_, index) => (
            <View className="border-border rounded-lg border px-3 py-2" key={index}>
              <Text>Deployment #{240 - index}</Text>
            </View>
          ))}
        </BottomSheet.Panel>
      </BottomSheet.Content>
    </BottomSheet>
  ),
};

/**
 * A `Form` around the header, panel and footer, so `Form.Button` in the footer
 * submits it. `shrink` lets the panel scroll inside the sheet's max height,
 * and `gap-0` leaves the parts' own spacing.
 */
export const WithForm: StoryDefinition = {
  render: () => {
    const [open, setOpen] = React.useState(false);
    const form = useForm({
      defaultValues: { name: 'Ada Lovelace', username: 'ada' },
      resolver: zodResolver(
        z.object({
          name: z.string().trim().min(1, 'Enter your name.'),
          username: z.string().trim().min(2, 'Use at least 2 characters.'),
        }),
      ),
    });

    return (
      <BottomSheet onOpenChange={setOpen} open={open}>
        <BottomSheet.Trigger className="self-start" variant="outline">
          Edit profile
        </BottomSheet.Trigger>
        <BottomSheet.Content>
          <Form className="shrink gap-0" form={form} onSubmit={() => setOpen(false)}>
            <BottomSheet.Header>
              <BottomSheet.Title>Edit profile</BottomSheet.Title>
              <BottomSheet.Description>
                Make changes to your profile, then save when you are done.
              </BottomSheet.Description>
            </BottomSheet.Header>
            <BottomSheet.Panel contentContainerClassName="gap-4">
              <Form.Field label="Name" name="name">
                <Form.Input autoComplete="name" />
              </Form.Field>
              <Form.Field
                description="Shown on your public profile."
                label="Username"
                name="username"
              >
                <Form.Input autoCapitalize="none" autoComplete="username" />
              </Form.Field>
            </BottomSheet.Panel>
            <BottomSheet.Footer>
              <BottomSheet.Close variant="outline">Cancel</BottomSheet.Close>
              <Form.Button>Save changes</Form.Button>
            </BottomSheet.Footer>
          </Form>
        </BottomSheet.Content>
      </BottomSheet>
    );
  },
};

// The sheets stay closed: Expo UI's web sheet is a top-layer `<dialog>`, which no frame holds.
export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="BottomSheet">
      <Story.Section title="Variants and states">
        <Text className="mb-4" tone="muted">
          A number up to 1 is a fraction of the screen&apos;s height, a larger one a height in
          points. Android&apos;s sheet is as tall as the largest and can also rest at half the
          screen.
        </Text>
        <Story.Matrix Cell={SnapPointsCell} columns={SNAP_POINT_COLUMNS} rows={SHEET_ROWS} />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
