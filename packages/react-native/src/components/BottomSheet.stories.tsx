import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import { z } from 'zod/v4';

import { type ComponentMatrixCellProps, Story } from './_internal/Story';
import { BottomSheet } from './BottomSheet';
import { Form } from './form/Form';
import { Input } from './form/Input';
import { Text } from './Text';

const meta = {
  component: BottomSheet,
  parameters: { layout: 'fullscreen' },
  title: 'components/BottomSheet',
} satisfies Meta<typeof BottomSheet>;

export default meta;
type ExampleContent = 'close-button' | 'form' | 'list';

type StoryDefinition = StoryObj<typeof meta>;

const CONTENT_COLUMNS: {
  description: string;
  key: ExampleContent;
  label: string;
}[] = [
  { description: 'Header, panel and footer', key: 'form', label: 'Form' },
  {
    description: 'Scroll the panel; from its top, drag down to close',
    key: 'list',
    label: 'Long content',
  },
  {
    description: 'showCloseButton, no footer',
    key: 'close-button',
    label: 'With close button',
  },
];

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
  {
    description: 'Rests at half; drag up to 90%',
    key: 'two',
    label: '[0.5, 0.9]',
    snapPoints: [0.5, 0.9],
  },
];

const profileSchema = z.object({
  name: z.string().trim().min(1, 'Enter your name.'),
  username: z.string().trim().min(2, 'Use at least 2 characters.'),
});

const ACTIVITY = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  label: `Deployment #${240 - index}`,
}));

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

function BottomSheetCell({ column }: ComponentMatrixCellProps) {
  const content = column.key as ExampleContent;
  const [open, setOpen] = useState(false);

  return (
    <BottomSheet onOpenChange={setOpen} open={open}>
      <BottomSheet.Trigger variant="outline">Open</BottomSheet.Trigger>
      <BottomSheet.Content showCloseButton={content === 'close-button'}>
        {content === 'form' ? <ProfileForm onSaved={() => setOpen(false)} /> : null}
        {content === 'list' ? <ActivityContent /> : null}
        {content === 'close-button' ? (
          <>
            <BottomSheet.Header>
              <BottomSheet.Title>Share link</BottomSheet.Title>
              <BottomSheet.Description>
                Anyone with the link can view this project.
              </BottomSheet.Description>
            </BottomSheet.Header>
            <BottomSheet.Panel>
              <Input readOnly value="https://pickle-ui.dev/p/8f2a" />
            </BottomSheet.Panel>
          </>
        ) : null}
      </BottomSheet.Content>
    </BottomSheet>
  );
}

/**
 * A `Form` around the header, panel and footer, so `Form.Button` in the footer
 * submits it. `shrink` lets the panel scroll inside the sheet's max height,
 * and `gap-0` leaves the parts' own spacing.
 */
function ProfileForm({ onSaved }: { onSaved: () => void }) {
  const form = useForm<z.infer<typeof profileSchema>>({
    defaultValues: { name: 'Ada Lovelace', username: 'ada' },
    resolver: zodResolver(profileSchema),
  });

  return (
    <Form className="shrink gap-0" form={form} onSubmit={onSaved}>
      <BottomSheet.Header>
        <BottomSheet.Title>Edit profile</BottomSheet.Title>
        <BottomSheet.Description>
          Make changes to your profile, then save when you are done.
        </BottomSheet.Description>
      </BottomSheet.Header>
      <BottomSheet.Panel contentContainerClassName="gap-6">
        <Form.Field label="Name" name="name">
          <Form.Input autoComplete="name" />
        </Form.Field>
        <Form.Field description="Shown on your public profile." label="Username" name="username">
          <Form.Input autoCapitalize="none" autoComplete="username" />
        </Form.Field>
      </BottomSheet.Panel>
      <BottomSheet.Footer>
        <BottomSheet.Close variant="outline">Cancel</BottomSheet.Close>
        <Form.Button>Save changes</Form.Button>
      </BottomSheet.Footer>
    </Form>
  );
}

function SnapPointsCell({ column }: ComponentMatrixCellProps) {
  const { snapPoints } = SNAP_POINT_COLUMNS.find(({ key }) => key === column.key) ?? {};

  return (
    <BottomSheet snapPoints={snapPoints}>
      <BottomSheet.Trigger variant="outline">Open</BottomSheet.Trigger>
      <BottomSheet.Content>
        <ActivityContent />
      </BottomSheet.Content>
    </BottomSheet>
  );
}

export const All: StoryDefinition = {
  render: () => (
    <Story.Layout className="max-w-5xl" title="BottomSheet">
      <Story.Section title="Content">
        <Text className="mb-4" tone="muted">
          The platform&apos;s bottom sheet, through Expo UI. It sizes itself to its content and
          closes when swiped down.
        </Text>
        <Story.Matrix
          Cell={BottomSheetCell}
          columns={CONTENT_COLUMNS}
          rows={[
            {
              description: 'Swipe down or tap outside to close',
              key: 'default',
              label: 'Default',
            },
          ]}
        />
      </Story.Section>
      <Story.Section title="Snap points">
        <Text className="mb-4" tone="muted">
          A number up to 1 is a fraction of the screen&apos;s height, a larger one a height in
          points. Android&apos;s sheet is as tall as the largest and can also rest at half the
          screen.
        </Text>
        <Story.Matrix
          Cell={SnapPointsCell}
          columns={SNAP_POINT_COLUMNS}
          rows={[
            {
              description: 'Drag between the snap points, down to close',
              key: 'default',
              label: 'Default',
            },
          ]}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
