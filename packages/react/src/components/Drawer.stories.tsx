import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { Button } from './Button';
import { Drawer, type DrawerContentProps, type DrawerProps } from './Drawer';
import { Form } from './form/Form';
import { Input } from './form/Input';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Text } from './Text';

const meta = {
  component: Drawer,
  subcomponents: {
    'Drawer.Close': Drawer.Close,
    'Drawer.Content': Drawer.Content,
    'Drawer.Description': Drawer.Description,
    'Drawer.Footer': Drawer.Footer,
    'Drawer.Header': Drawer.Header,
    'Drawer.Panel': Drawer.Panel,
    'Drawer.Title': Drawer.Title,
    'Drawer.Trigger': Drawer.Trigger,
  },
  title: 'Overlays/Drawer',
} satisfies Meta<typeof Drawer>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const SIDE_COLUMNS: {
  description: string;
  key: NonNullable<DrawerProps['side']>;
  label: string;
}[] = [
  { description: 'Slides in from the right edge', key: 'right', label: 'Right (default)' },
  { description: 'side="left" on the root', key: 'left', label: 'Left' },
];

const VARIANT_ROWS: {
  description: string;
  key: NonNullable<DrawerContentProps['variant']>;
  label: string;
}[] = [
  {
    description: 'Floats away from the viewport edges',
    key: 'inset',
    label: 'Inset (default)',
  },
  {
    description: 'Docked to its edge, rounded inside',
    key: 'attached',
    label: 'Attached',
  },
  {
    description: 'Docked to its edge, square',
    key: 'straight',
    label: 'Straight',
  },
];

const SIZE_ROWS: {
  description: string;
  key: NonNullable<DrawerContentProps['size']>;
  label: string;
}[] = [
  { description: 'max-w-sm', key: 'sm', label: 'Small' },
  { description: 'max-w-md', key: 'md', label: 'Medium (default)' },
  { description: 'max-w-xl', key: 'lg', label: 'Large' },
];

const SIZE_COLUMNS = [
  { description: 'showCloseButton, no footer', key: 'open', label: 'With close button' },
];

function NestedDrawer() {
  return (
    <Story.Frame className="h-72">
      {(container) => (
        <Drawer modal={false} open>
          <Drawer.Content initialFocus={false} portalProps={{ container }}>
            <Drawer.Header>
              <Drawer.Title>Team members</Drawer.Title>
              <Drawer.Description>The next drawer opens over this one.</Drawer.Description>
            </Drawer.Header>
            <Drawer modal={false} open>
              <Drawer.Content initialFocus={false} portalProps={{ container }}>
                <Drawer.Header>
                  <Drawer.Title>Invite a member</Drawer.Title>
                  <Drawer.Description>They get an email with a link.</Drawer.Description>
                </Drawer.Header>
                <Drawer.Panel>
                  <Input aria-label="Email" placeholder="ada@example.com" type="email" />
                </Drawer.Panel>
                <Drawer.Footer>
                  <Drawer.Close render={<Button />}>Send</Drawer.Close>
                </Drawer.Footer>
              </Drawer.Content>
            </Drawer>
          </Drawer.Content>
        </Drawer>
      )}
    </Story.Frame>
  );
}

function NoPanelDrawer() {
  return (
    <Story.Frame className="h-72">
      {(container) => (
        <Drawer modal={false} open>
          <Drawer.Content initialFocus={false} portalProps={{ container }}>
            <Drawer.Header>
              <Drawer.Title>Release notes</Drawer.Title>
              <Drawer.Description>The footer is at the end of the text.</Drawer.Description>
            </Drawer.Header>
            <div className="grid gap-2 px-6 pb-6">
              {Array.from({ length: 24 }, (_, index) => (
                <Text key={index}>Version 1.{24 - index}.0 fixes a bug.</Text>
              ))}
            </div>
            <Drawer.Footer>
              <Drawer.Close render={<Button variant="outline" />}>Close</Drawer.Close>
            </Drawer.Footer>
          </Drawer.Content>
        </Drawer>
      )}
    </Story.Frame>
  );
}

function SizeCell({ row }: ComponentMatrixCellProps) {
  return (
    <Story.Frame className="h-64">
      {(container) => (
        <Drawer modal={false} open>
          <Drawer.Content
            initialFocus={false}
            portalProps={{ container }}
            showCloseButton
            size={row.key as DrawerContentProps['size']}
          >
            <Drawer.Header>
              <Drawer.Title>Share link</Drawer.Title>
              <Drawer.Description>Anyone with the link can view this project.</Drawer.Description>
            </Drawer.Header>
            <Drawer.Panel>
              <Input aria-label="Link" readOnly value="https://pickle-ui.dev/p/8f2a" />
            </Drawer.Panel>
          </Drawer.Content>
        </Drawer>
      )}
    </Story.Frame>
  );
}

function VariantCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Story.Frame className="h-96">
      {(container) => (
        <Drawer modal={false} open side={column.key as DrawerProps['side']}>
          <Drawer.Content
            initialFocus={false}
            portalProps={{ container }}
            variant={row.key as DrawerContentProps['variant']}
          >
            <Drawer.Header>
              <Drawer.Title>Activity</Drawer.Title>
              <Drawer.Description>The last 24 deployments.</Drawer.Description>
            </Drawer.Header>
            <Drawer.Panel className="grid content-start gap-2">
              {Array.from({ length: 24 }, (_, index) => (
                <div className="rounded-lg border px-3 py-2" key={index}>
                  <Text>Deployment #{240 - index}</Text>
                </div>
              ))}
            </Drawer.Panel>
            <Drawer.Footer>
              <Drawer.Close render={<Button variant="outline" />}>Close</Drawer.Close>
            </Drawer.Footer>
          </Drawer.Content>
        </Drawer>
      )}
    </Story.Frame>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <Drawer>
      <Drawer.Trigger render={<Button variant="outline" />}>Share</Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>Share link</Drawer.Title>
          <Drawer.Description>Anyone with the link can view this project.</Drawer.Description>
        </Drawer.Header>
        <Drawer.Panel>
          <Input aria-label="Link" readOnly value="https://pickle-ui.dev/p/8f2a" />
        </Drawer.Panel>
        <Drawer.Footer>
          <Drawer.Close render={<Button />}>Done</Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  ),
};

/**
 * A `Form` around the header, panel and footer, so `Form.Button` in the footer
 * submits it. `contents` and `space-y-0` leave their layout to the drawer.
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
      <Drawer
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          // Drops the edits a cancel left.
          if (nextOpen) form.reset();
        }}
        open={isOpen}
      >
        <Drawer.Trigger render={<Button variant="outline" />}>Edit profile</Drawer.Trigger>
        <Drawer.Content>
          <Form
            className="contents space-y-0"
            form={form}
            onSubmit={(values) => {
              form.reset(values);
              setOpen(false);
            }}
          >
            <Drawer.Header>
              <Drawer.Title>Edit profile</Drawer.Title>
              <Drawer.Description>Make changes, then save when you are done.</Drawer.Description>
            </Drawer.Header>
            <Drawer.Panel className="space-y-4">
              <Form.Field label="Name" name="name">
                <Form.Input autoComplete="name" />
              </Form.Field>
              <Form.Field label="Username" name="username">
                <Form.Input autoComplete="username" />
              </Form.Field>
            </Drawer.Panel>
            <Drawer.Footer>
              <Drawer.Close render={<Button variant="outline" />}>Cancel</Drawer.Close>
              <Form.Button type="submit">Save changes</Form.Button>
            </Drawer.Footer>
          </Form>
        </Drawer.Content>
      </Drawer>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Drawer">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={VariantCell}
          cellClassName="p-0"
          columns={SIDE_COLUMNS}
          rows={VARIANT_ROWS}
        />
      </Story.Section>

      <Story.Section title="Sizes">
        <Story.Matrix Cell={SizeCell} cellClassName="p-0" columns={SIZE_COLUMNS} rows={SIZE_ROWS} />
      </Story.Section>

      <Story.Section title="Edge cases">
        <div className="grid gap-3">
          <Text tone="muted" variant="small">
            Without a Panel, the whole drawer scrolls
          </Text>
          <NoPanelDrawer />
        </div>
        <div className="grid gap-3">
          <Text tone="muted" variant="small">
            Nested: the first drawer moves behind the next one
          </Text>
          <NestedDrawer />
        </div>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
