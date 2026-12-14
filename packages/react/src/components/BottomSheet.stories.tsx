import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { BottomSheet } from './BottomSheet';
import { Button } from './Button';
import { Form } from './form/Form';
import { Input } from './form/Input';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Text } from './Text';

const meta = {
  component: BottomSheet,
  title: 'components/BottomSheet',
} satisfies Meta<typeof BottomSheet>;

export default meta;
type ExampleContent = 'close-button' | 'form' | 'list' | 'snap-points';

type StoryDefinition = StoryObj<typeof meta>;

const CONTENT_COLUMNS: {
  description: string;
  key: ExampleContent;
  label: string;
}[] = [
  { description: 'Header, panel and footer', key: 'form', label: 'Form' },
  {
    description: 'The panel scrolls between header and footer',
    key: 'list',
    label: 'Long content',
  },
  {
    description: 'showCloseButton, no footer',
    key: 'close-button',
    label: 'With close button',
  },
];

const SNAP_POINTS = [0.5, 1];

const SNAP_POINTS_COLUMNS: {
  description: string;
  key: ExampleContent;
  label: string;
}[] = [
  {
    description: 'No footer: at half height it would sit below the screen',
    key: 'snap-points',
    label: 'Long content',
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

function Activity({ description }: { description: string }) {
  return (
    <>
      <BottomSheet.Header>
        <BottomSheet.Title>Activity</BottomSheet.Title>
        <BottomSheet.Description>{description}</BottomSheet.Description>
      </BottomSheet.Header>
      <BottomSheet.Panel className="grid content-start gap-2">
        {ACTIVITY.map(({ id, label }) => (
          <div className="rounded-lg border px-3 py-2" key={id}>
            <Text variant="body">{label}</Text>
          </div>
        ))}
      </BottomSheet.Panel>
    </>
  );
}

function BottomSheetExample({ content, trigger }: { content: ExampleContent; trigger: string }) {
  const [open, setOpen] = React.useState(false);

  return (
    <BottomSheet
      onOpenChange={setOpen}
      open={open}
      snapPoints={content === 'snap-points' ? SNAP_POINTS : undefined}
    >
      <BottomSheet.Trigger render={<Button variant="outline" />}>{trigger}</BottomSheet.Trigger>
      <BottomSheet.Content showCloseButton={content === 'close-button'}>
        {content === 'form' ? <ProfileForm onSaved={() => setOpen(false)} /> : null}
        {content === 'list' ? (
          <>
            <Activity description="The last 24 deployments." />
            <BottomSheet.Footer>
              <BottomSheet.Close render={<Button variant="outline" />}>Close</BottomSheet.Close>
            </BottomSheet.Footer>
          </>
        ) : null}
        {content === 'snap-points' ? (
          <>
            <Activity description="Drag up to see all 24 deployments." />
            <BottomSheet.Footer>
              <BottomSheet.Close render={<Button variant="outline" />}>Close</BottomSheet.Close>
            </BottomSheet.Footer>
          </>
        ) : null}
        {content === 'close-button' ? (
          <>
            <BottomSheet.Header>
              <BottomSheet.Title>Share link</BottomSheet.Title>
              <BottomSheet.Description>
                Anyone with the link can view this project. Swipe down to close.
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

function ContentCell({ column }: ComponentMatrixCellProps) {
  return <BottomSheetExample content={column.key as ExampleContent} trigger="Open" />;
}

/**
 * A `Form` around the header, panel and footer, so `Form.Button` in the footer
 * submits it. `contents` (and no `space-y`) keeps the three parts laid out
 * by the sheet.
 */
function ProfileForm({ onSaved }: { onSaved: () => void }) {
  const form = useForm<z.infer<typeof profileSchema>>({
    defaultValues: { name: 'Ada Lovelace', username: 'ada' },
    resolver: zodResolver(profileSchema),
  });

  return (
    <Form className="contents space-y-0" form={form} onSubmit={onSaved}>
      <BottomSheet.Header>
        <BottomSheet.Title>Edit profile</BottomSheet.Title>
        <BottomSheet.Description>
          Make changes to your profile, then save when you are done.
        </BottomSheet.Description>
      </BottomSheet.Header>
      <BottomSheet.Panel className="space-y-4">
        <Form.Field label="Name" name="name">
          <Form.Input autoComplete="name" />
        </Form.Field>
        <Form.Field description="Shown on your public profile." label="Username" name="username">
          <Form.Input autoComplete="username" />
        </Form.Field>
      </BottomSheet.Panel>
      <BottomSheet.Footer>
        <BottomSheet.Close render={<Button variant="outline" />}>Cancel</BottomSheet.Close>
        <Form.Button type="submit">Save changes</Form.Button>
      </BottomSheet.Footer>
    </Form>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <BottomSheet>
      <BottomSheet.Trigger render={<Button variant="outline" />}>Share</BottomSheet.Trigger>
      <BottomSheet.Content>
        <BottomSheet.Header>
          <BottomSheet.Title>Share link</BottomSheet.Title>
          <BottomSheet.Description>
            Anyone with the link can view this project.
          </BottomSheet.Description>
        </BottomSheet.Header>
        <BottomSheet.Panel>
          <Input aria-label="Link" readOnly value="https://pickle-ui.dev/p/8f2a" />
        </BottomSheet.Panel>
        <BottomSheet.Footer>
          <BottomSheet.Close render={<Button />}>Done</BottomSheet.Close>
        </BottomSheet.Footer>
      </BottomSheet.Content>
    </BottomSheet>
  ),
};

/**
 * Opens at half height and drags up to full height. List `snapPoints` from
 * the lowest to the highest: the panel scrolls at the last one.
 */
export const SnapPoints: StoryDefinition = {
  render: () => (
    <BottomSheet snapPoints={[0.5, 1]}>
      <BottomSheet.Trigger render={<Button variant="outline" />}>Activity</BottomSheet.Trigger>
      <BottomSheet.Content>
        <BottomSheet.Header>
          <BottomSheet.Title>Activity</BottomSheet.Title>
          <BottomSheet.Description>Drag up to see all 24 deployments.</BottomSheet.Description>
        </BottomSheet.Header>
        <BottomSheet.Panel className="grid content-start gap-2">
          {Array.from({ length: 24 }, (_, index) => (
            <div className="rounded-lg border px-3 py-2" key={index}>
              <Text>Deployment #{240 - index}</Text>
            </div>
          ))}
        </BottomSheet.Panel>
      </BottomSheet.Content>
    </BottomSheet>
  ),
};

/**
 * A `Form` around the header, panel and footer, so `Form.Button` in the footer
 * submits it. `contents` and `space-y-0` leave their layout to the sheet.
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
        <BottomSheet.Trigger render={<Button variant="outline" />}>
          Edit profile
        </BottomSheet.Trigger>
        <BottomSheet.Content>
          <Form className="contents space-y-0" form={form} onSubmit={() => setOpen(false)}>
            <BottomSheet.Header>
              <BottomSheet.Title>Edit profile</BottomSheet.Title>
              <BottomSheet.Description>
                Make changes, then save when you are done.
              </BottomSheet.Description>
            </BottomSheet.Header>
            <BottomSheet.Panel className="space-y-4">
              <Form.Field label="Name" name="name">
                <Form.Input autoComplete="name" />
              </Form.Field>
              <Form.Field label="Username" name="username">
                <Form.Input autoComplete="username" />
              </Form.Field>
            </BottomSheet.Panel>
            <BottomSheet.Footer>
              <BottomSheet.Close render={<Button variant="outline" />}>Cancel</BottomSheet.Close>
              <Form.Button type="submit">Save changes</Form.Button>
            </BottomSheet.Footer>
          </Form>
        </BottomSheet.Content>
      </BottomSheet>
    );
  },
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="BottomSheet">
      <Story.Section title="Content">
        <Story.Matrix
          Cell={ContentCell}
          columns={CONTENT_COLUMNS}
          rows={[
            {
              description: 'Rises from the bottom edge, closes on a swipe down',
              key: 'content',
              label: 'content',
            },
          ]}
        />
      </Story.Section>

      <Story.Section title="Snap points">
        <Story.Matrix
          Cell={ContentCell}
          columns={SNAP_POINTS_COLUMNS}
          rows={[
            {
              description: 'Opens at half height, drags up to full height',
              key: 'snap-points',
              label: 'snapPoints={[0.5, 1]}',
            },
          ]}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
