import type { Meta, StoryObj } from '@storybook/react-vite';

import { Toast as ToastPrimitive } from '@base-ui/react/toast';
import * as React from 'react';

import { Button } from './Button';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Toast, type ToastProviderProps } from './Toast';

const meta = {
  component: Toast.Provider,
  title: 'Feedback/Toast',
} satisfies Meta<typeof Toast.Provider>;

export default meta;
type Position = NonNullable<ToastProviderProps['position']>;
type StoryDefinition = StoryObj<typeof meta>;

const TYPE_ROWS = [
  { description: 'No type', key: 'default', label: 'Default' },
  { key: 'success', label: 'Success' },
  { key: 'error', label: 'Error' },
  { key: 'warning', label: 'Warning' },
  { key: 'info', label: 'Info' },
  { key: 'loading', label: 'Loading' },
];

const CONTENT_COLUMNS = [
  { key: 'title', label: 'Title' },
  { key: 'description', label: 'Description' },
  { description: 'actionProps', key: 'action', label: 'Action' },
];

const VERTICAL_COLUMNS = [
  { key: 'top', label: 'Top' },
  { description: 'The default', key: 'bottom', label: 'Bottom' },
];

const HORIZONTAL_ROWS = [
  { key: 'left', label: 'Left' },
  { key: 'center', label: 'Center' },
  { description: 'The default', key: 'right', label: 'Right' },
];

const CONTENT: Record<string, { action: string; description: string; title: string }> = {
  default: {
    action: 'Open',
    description: 'Anyone with the link can view it.',
    title: 'Link copied',
  },
  error: {
    action: 'Retry',
    description: 'Check your connection.',
    title: 'Could not save',
  },
  info: {
    action: 'Reload',
    description: 'Version 1.5 is ready.',
    title: 'Update available',
  },
  loading: { action: 'Cancel', description: '12 of 48 done.', title: 'Uploading photos' },
  success: { action: 'Undo', description: 'Your profile is up to date.', title: 'Changes saved' },
  warning: {
    action: 'Upgrade',
    description: '1 GB left.',
    title: 'Storage low',
  },
};

type ToastOptions = Parameters<typeof Toast.manager.add>[0];

/** Adds its toast once, and keeps it open. */
function AddToast(options: ToastOptions) {
  const { add } = Toast.useToast();
  const added = React.useRef(false);

  React.useEffect(() => {
    if (added.current) return;

    added.current = true;
    add({ ...options, timeout: 0 });
  }, [add, options]);

  return null;
}

/** A provider of its own per cell, as each shows one toast. */
function OpenToast({
  className,
  label,
  position,
  ...options
}: ToastOptions & { className: string; label: string; position?: Position }) {
  const [manager] = React.useState(() => ToastPrimitive.createToastManager());

  return (
    <Story.Frame className={className}>
      {(container) => (
        <Toast.Provider
          portalProps={{ container }}
          position={position}
          toastManager={manager}
          viewportLabel={label}
        >
          <AddToast {...options} />
        </Toast.Provider>
      )}
    </Story.Frame>
  );
}

function PositionCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <OpenToast
      className="h-28"
      label={`${column.label} ${row.label}`}
      position={`${column.key}-${row.key}` as Position}
      title="Changes saved"
    />
  );
}

function TypeCell({ column, row }: ComponentMatrixCellProps) {
  const { action, description, title } = CONTENT[row.key];

  return (
    <OpenToast
      actionProps={column.key === 'action' ? { children: action } : undefined}
      className="h-28"
      description={column.key === 'title' ? undefined : description}
      label={`${row.label}, ${column.label}`}
      title={title}
      type={row.key === 'default' ? undefined : row.key}
    />
  );
}

/**
 * Mount one `Toast.Provider` near the root of the app: the decorator stands for
 * it here. A component under it adds toasts with `Toast.useToast()`, or anywhere with
 * `Toast.manager`. `add` returns the toast's id, which `close` and `update` take.
 */
export const Default: StoryDefinition = {
  decorators: [
    (StoryFn) => (
      <Toast.Provider>
        <StoryFn />
      </Toast.Provider>
    ),
  ],
  render: () => {
    const toast = Toast.useToast();

    return (
      <Button
        onClick={() =>
          toast.add({
            description: 'Your changes have been saved.',
            title: 'Saved',
            type: 'success',
          })
        }
        variant="outline"
      >
        Save
      </Button>
    );
  },
};

/** `promise` shows a loading toast, then replaces it once the promise settles. */
export const WithPromise: StoryDefinition = {
  decorators: [
    (StoryFn) => (
      <Toast.Provider>
        <StoryFn />
      </Toast.Provider>
    ),
  ],
  render: () => {
    const toast = Toast.useToast();

    return (
      <Button
        onClick={() =>
          toast.promise(new Promise((resolve) => setTimeout(resolve, 2000)), {
            error: { description: 'Try again later.', title: 'Could not publish' },
            loading: { description: 'Publishing your post…', title: 'Publishing' },
            success: { description: 'Your post is live.', title: 'Published' },
          })
        }
        variant="outline"
      >
        Publish
      </Button>
    );
  },
};

/**
 * `Toast.manager` adds a toast from anywhere, including outside React.
 * `actionProps` adds a button to the toast, here to close it.
 */
export const WithManager: StoryDefinition = {
  // On its own page: every provider of a page shows the global manager's toasts.
  parameters: { docs: { story: { height: '12rem', inline: false } } },
  render: () => (
    <Toast.Provider position="top-center">
      <Button
        onClick={() => {
          const id = Toast.manager.add({
            actionProps: { children: 'Later', onClick: () => Toast.manager.close(id) },
            description: 'A new version is available.',
            title: 'Update ready',
            type: 'info',
          });
        }}
        variant="outline"
      >
        Check for updates
      </Button>
    </Toast.Provider>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Toast">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={TypeCell}
          cellClassName="p-0"
          cellWidth="18rem"
          columns={CONTENT_COLUMNS}
          rows={TYPE_ROWS}
          title="Types"
        />
        <Story.Matrix
          Cell={PositionCell}
          cellClassName="p-0"
          cellWidth="28rem"
          columns={VERTICAL_COLUMNS}
          rows={HORIZONTAL_ROWS}
          title="Positions"
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
