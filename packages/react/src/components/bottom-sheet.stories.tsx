import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { BottomSheet } from './bottom-sheet';
import { Button } from './button';
import { Form } from './form/form';
import { Input } from './form/input';
import { type ComponentMatrixCellProps, Story } from './helpers/story';
import { Text } from './text';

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
type ExampleContent = 'close-button' | 'form' | 'list';

type StoryDefinition = StoryObj<typeof meta>;

const CONTENT_COLUMNS: {
  description?: string;
  key: ExampleContent;
  label: string;
}[] = [
  { key: 'form', label: 'Form' },
  { key: 'list', label: 'Long content' },
  { description: 'showCloseButton', key: 'close-button', label: 'With close button' },
];

const ACTIVITY = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  label: `Deployment #${240 - index}`,
}));

const SHEET_ROWS = [{ key: 'open', label: 'Open' }];

function ContentCell({ column }: ComponentMatrixCellProps) {
  return (
    <Story.Frame className="h-112">
      {(container) => (
        <BottomSheet modal={false} open>
          <BottomSheet.Content
            initialFocus={false}
            portalProps={{ container }}
            showCloseButton={column.key === 'close-button'}
          >
            <SheetContent content={column.key as ExampleContent} />
          </BottomSheet.Content>
        </BottomSheet>
      )}
    </Story.Frame>
  );
}

function NestedSheet() {
  return (
    <Story.Frame className="h-80">
      {(container) => (
        <BottomSheet modal={false} open>
          <BottomSheet.Content initialFocus={false} portalProps={{ container }}>
            <BottomSheet.Header>
              <BottomSheet.Title>Team members</BottomSheet.Title>
              <BottomSheet.Description>Six people can edit this project.</BottomSheet.Description>
            </BottomSheet.Header>
            <BottomSheet.Panel className="min-h-32">
              <Text>Ada Lovelace</Text>
            </BottomSheet.Panel>
            <BottomSheet modal={false} open>
              <BottomSheet.Content initialFocus={false} portalProps={{ container }}>
                <BottomSheet.Header>
                  <BottomSheet.Title>Invite a member</BottomSheet.Title>
                  <BottomSheet.Description>They get an email with a link.</BottomSheet.Description>
                </BottomSheet.Header>
                <BottomSheet.Footer>
                  <BottomSheet.Close render={<Button />}>Send</BottomSheet.Close>
                </BottomSheet.Footer>
              </BottomSheet.Content>
            </BottomSheet>
          </BottomSheet.Content>
        </BottomSheet>
      )}
    </Story.Frame>
  );
}

function ProfileForm() {
  const form = useForm({ defaultValues: { name: 'Ada Lovelace', username: 'ada' } });

  return (
    <Form className="contents space-y-0" form={form} onSubmit={() => {}}>
      <BottomSheet.Header>
        <BottomSheet.Title>Edit profile</BottomSheet.Title>
        <BottomSheet.Description>This is how other members see you.</BottomSheet.Description>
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

function SheetContent({ content }: { content: ExampleContent }) {
  if (content === 'form') {
    return <ProfileForm />;
  }

  if (content === 'list') {
    return (
      <>
        <BottomSheet.Header>
          <BottomSheet.Title>Activity</BottomSheet.Title>
          <BottomSheet.Description>The last 24 deployments.</BottomSheet.Description>
        </BottomSheet.Header>
        <BottomSheet.Panel className="grid content-start gap-2">
          {ACTIVITY.map(({ id, label }) => (
            <div className="rounded-lg border px-3 py-2" key={id}>
              <Text>{label}</Text>
            </div>
          ))}
        </BottomSheet.Panel>
        <BottomSheet.Footer>
          <BottomSheet.Close render={<Button variant="outline" />}>Close</BottomSheet.Close>
        </BottomSheet.Footer>
      </>
    );
  }

  return (
    <>
      <BottomSheet.Header>
        <BottomSheet.Title>Share link</BottomSheet.Title>
        <BottomSheet.Description>
          Anyone with the link can view this project.
        </BottomSheet.Description>
      </BottomSheet.Header>
      <BottomSheet.Panel>
        <Input aria-label="Link" readOnly value="https://pickle-ui.dev/p/8f2a" />
      </BottomSheet.Panel>
    </>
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
          <BottomSheet.Description>The last 24 deployments.</BottomSheet.Description>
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
    const [isOpen, setOpen] = React.useState(false);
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
      <BottomSheet
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          // Drops the edits a cancel left.
          if (nextOpen) form.reset();
        }}
        open={isOpen}
      >
        <BottomSheet.Trigger render={<Button variant="outline" />}>
          Edit profile
        </BottomSheet.Trigger>
        <BottomSheet.Content>
          <Form
            className="contents space-y-0"
            form={form}
            onSubmit={(values) => {
              form.reset(values);
              setOpen(false);
            }}
          >
            <BottomSheet.Header>
              <BottomSheet.Title>Edit profile</BottomSheet.Title>
              <BottomSheet.Description>This is how other members see you.</BottomSheet.Description>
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

/**
 * Put the second sheet in the `Content` of the first. It opens on top, and closing it goes back to
 * the first.
 */
export const Nested: StoryDefinition = {
  render: () => (
    <BottomSheet>
      <BottomSheet.Trigger render={<Button variant="outline" />}>Team members</BottomSheet.Trigger>
      <BottomSheet.Content>
        <BottomSheet.Header>
          <BottomSheet.Title>Team members</BottomSheet.Title>
          <BottomSheet.Description>Three people can edit this project.</BottomSheet.Description>
        </BottomSheet.Header>
        <BottomSheet.Panel className="space-y-2">
          <Text>Ada Lovelace</Text>
          <Text>Grace Hopper</Text>
          <Text>Alan Turing</Text>
        </BottomSheet.Panel>
        <BottomSheet.Footer>
          <BottomSheet.Close render={<Button variant="outline" />}>Done</BottomSheet.Close>
          <BottomSheet>
            <BottomSheet.Trigger render={<Button />}>Invite a member</BottomSheet.Trigger>
            <BottomSheet.Content>
              <BottomSheet.Header>
                <BottomSheet.Title>Invite a member</BottomSheet.Title>
                <BottomSheet.Description>They get an email with a link.</BottomSheet.Description>
              </BottomSheet.Header>
              <BottomSheet.Panel>
                <Input aria-label="Email" placeholder="ada@example.com" type="email" />
              </BottomSheet.Panel>
              <BottomSheet.Footer>
                <BottomSheet.Close render={<Button variant="outline" />}>Cancel</BottomSheet.Close>
                <BottomSheet.Close render={<Button />}>Send</BottomSheet.Close>
              </BottomSheet.Footer>
            </BottomSheet.Content>
          </BottomSheet>
        </BottomSheet.Footer>
      </BottomSheet.Content>
    </BottomSheet>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="BottomSheet">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={ContentCell}
          cellClassName="p-0"
          cellWidth="18rem"
          columns={CONTENT_COLUMNS}
          rows={SHEET_ROWS}
        />
      </Story.Section>
      <Story.Section title="Edge cases">
        <div className="grid gap-3">
          <Text tone="muted" variant="small">
            Nested
          </Text>
          <NestedSheet />
        </div>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
