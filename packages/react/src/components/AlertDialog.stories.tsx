import type { Meta, StoryObj } from '@storybook/react-vite';

import * as React from 'react';

import { AlertDialog, type AlertDialogContentProps } from './AlertDialog';
import { Button } from './Button';
import { Dialog } from './Dialog';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Text } from './Text';

const meta = {
  component: AlertDialog,
  subcomponents: {
    'AlertDialog.Close': AlertDialog.Close,
    'AlertDialog.Content': AlertDialog.Content,
    'AlertDialog.Description': AlertDialog.Description,
    'AlertDialog.Footer': AlertDialog.Footer,
    'AlertDialog.Header': AlertDialog.Header,
    'AlertDialog.Title': AlertDialog.Title,
    'AlertDialog.Trigger': AlertDialog.Trigger,
  },
  title: 'Overlays/AlertDialog',
} satisfies Meta<typeof AlertDialog>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const OPEN_COLUMNS = [
  { description: 'In a frame that stands for the screen', key: 'open', label: 'Open' },
];

const SIZE_ROWS: {
  description: string;
  key: NonNullable<AlertDialogContentProps['size']>;
  label: string;
}[] = [
  { description: 'max-w-sm', key: 'sm', label: 'Small' },
  { description: 'max-w-lg, the default', key: 'md', label: 'Medium' },
  { description: 'max-w-2xl', key: 'lg', label: 'Large' },
];

const CONTENT_ROWS = [
  {
    description: 'Title wraps onto several lines',
    key: 'long',
    label: 'Long title',
  },
  {
    description: 'Destructive action button',
    key: 'destructive',
    label: 'Destructive',
  },
];

const CONTENT: Record<string, { action: string; description: string; title: string }> = {
  destructive: {
    action: 'Delete project',
    description:
      'This permanently deletes the project and its deployments. This action cannot be undone.',
    title: 'Delete this project?',
  },
  long: {
    action: 'Archive',
    description: 'Members keep their exported data. You can restore the workspace within 30 days.',
    title: 'Archive this workspace and remove access for every member?',
  },
  overflow: {
    action: 'Accept',
    description: 'We changed how long we keep your data. '.repeat(16).trim(),
    title: 'Accept the new terms?',
  },
  short: {
    action: 'Discard',
    description: 'Your unsaved edits will be lost.',
    title: 'Discard changes?',
  },
};

function ContentCell({ row }: ComponentMatrixCellProps) {
  return <OpenAlertDialog content={row.key} />;
}

/**
 * An alert dialog is always modal: several open at once would lock the page.
 * `Dialog` shares its context and can be non-modal, so it stands in for the root.
 */
function OpenAlertDialog({
  content,
  size,
}: {
  content: string;
  size?: AlertDialogContentProps['size'];
}) {
  const { action, description, title } = CONTENT[content];

  return (
    <Story.Frame className="h-64">
      {(container) => (
        <Dialog modal={false} open>
          <AlertDialog.Content initialFocus={false} portalProps={{ container }} size={size}>
            <AlertDialog.Header>
              <AlertDialog.Title>{title}</AlertDialog.Title>
              <AlertDialog.Description>{description}</AlertDialog.Description>
            </AlertDialog.Header>
            <AlertDialog.Footer>
              <AlertDialog.Close render={<Button variant="outline" />}>Cancel</AlertDialog.Close>
              <AlertDialog.Close
                render={<Button variant={content === 'destructive' ? 'destructive' : 'default'} />}
              >
                {action}
              </AlertDialog.Close>
            </AlertDialog.Footer>
          </AlertDialog.Content>
        </Dialog>
      )}
    </Story.Frame>
  );
}

function SizeCell({ row }: ComponentMatrixCellProps) {
  return <OpenAlertDialog content="short" size={row.key as AlertDialogContentProps['size']} />;
}

export const Default: StoryDefinition = {
  render: () => (
    <AlertDialog>
      <AlertDialog.Trigger render={<Button variant="outline" />}>Discard</AlertDialog.Trigger>
      <AlertDialog.Content>
        <AlertDialog.Header>
          <AlertDialog.Title>Discard changes?</AlertDialog.Title>
          <AlertDialog.Description>Your unsaved edits will be lost.</AlertDialog.Description>
        </AlertDialog.Header>
        <AlertDialog.Footer>
          <AlertDialog.Close render={<Button variant="outline" />}>Cancel</AlertDialog.Close>
          <AlertDialog.Close render={<Button />}>Discard</AlertDialog.Close>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog>
  ),
};

/** Stays open, and ignores Escape and the backdrop, until the request settles. */
export const Pending: StoryDefinition = {
  render: () => {
    const [isOpen, setOpen] = React.useState(false);
    const [isPending, setPending] = React.useState(false);

    return (
      <AlertDialog onOpenChange={(next) => isPending || setOpen(next)} open={isOpen}>
        <AlertDialog.Trigger render={<Button variant="outline-destructive" />}>
          Delete
        </AlertDialog.Trigger>
        <AlertDialog.Content>
          <AlertDialog.Header>
            <AlertDialog.Title>Delete this project?</AlertDialog.Title>
            <AlertDialog.Description>
              This permanently deletes the project and its deployments.
            </AlertDialog.Description>
          </AlertDialog.Header>
          <AlertDialog.Footer>
            <AlertDialog.Close disabled={isPending} render={<Button variant="outline" />}>
              Cancel
            </AlertDialog.Close>
            <Button
              loading={isPending}
              onClick={async () => {
                setPending(true);

                try {
                  await new Promise((resolve) => setTimeout(resolve, 2000));
                  setOpen(false);
                } finally {
                  setPending(false);
                }
              }}
              variant="destructive"
            >
              Delete project
            </Button>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="AlertDialog">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={ContentCell}
          cellClassName="p-0"
          columns={OPEN_COLUMNS}
          rows={CONTENT_ROWS}
        />
      </Story.Section>

      <Story.Section title="Sizes">
        <Story.Matrix Cell={SizeCell} cellClassName="p-0" columns={OPEN_COLUMNS} rows={SIZE_ROWS} />
      </Story.Section>
      <Story.Section title="Edge cases">
        <div className="grid gap-3">
          <Text tone="muted" variant="small">
            Taller than the screen: it scrolls
          </Text>
          <OpenAlertDialog content="overflow" />
        </div>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
