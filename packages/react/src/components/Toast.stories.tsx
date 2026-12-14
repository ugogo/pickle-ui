import type { Meta, StoryObj } from '@storybook/react-vite';

import * as React from 'react';

import { Button } from './Button';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';
import { Toast, type ToastProviderProps } from './Toast';

const meta = {
  component: Toast.Provider,
  title: 'components/Toast',
} satisfies Meta<typeof Toast.Provider>;

export default meta;
type Position = NonNullable<ToastProviderProps['position']>;
type StoryDefinition = StoryObj<typeof meta>;

const TYPE_ROWS = [
  { description: 'No type: no icon', key: 'default', label: 'Default' },
  { description: 'type: "success"', key: 'success', label: 'Success' },
  { description: 'type: "error"', key: 'error', label: 'Error' },
  { description: 'type: "warning"', key: 'warning', label: 'Warning' },
  { description: 'type: "info"', key: 'info', label: 'Info' },
  { description: 'type: "loading", what promise() shows first', key: 'loading', label: 'Loading' },
];

const CONTENT_COLUMNS = [
  { description: 'title alone', key: 'title', label: 'Title' },
  { description: 'title and description', key: 'description', label: 'Description' },
  { description: 'actionProps adds a button', key: 'action', label: 'Action' },
];

const OUTCOME_ROWS = [
  { description: 'Loading, then success after 2s', key: 'resolves', label: 'Resolves' },
  { description: 'Loading, then error after 2s', key: 'rejects', label: 'Rejects' },
];

const MESSAGE_COLUMNS = [
  { description: 'Each state is a string', key: 'string', label: 'Strings' },
  { description: 'Each state is { title, description }', key: 'object', label: 'Objects' },
];

const VERTICAL_ROWS = [
  { description: 'Swipe up to dismiss', key: 'top', label: 'Top' },
  {
    description: 'Swipe down to dismiss. The default, on the right',
    key: 'bottom',
    label: 'Bottom',
  },
];

const HORIZONTAL_COLUMNS = [
  { description: 'Also swipes left', key: 'left', label: 'Left' },
  { description: 'Swipes up or down only', key: 'center', label: 'Center' },
  { description: 'Also swipes right', key: 'right', label: 'Right' },
];

/** The position of `All`'s one provider, and its setter. */
const PositionContext = React.createContext<[Position, (position: Position) => void]>([
  'bottom-right',
  () => undefined,
]);

function PositionCell({ column, row }: ComponentMatrixCellProps) {
  const [position, setPosition] = React.useContext(PositionContext);
  const value = `${row.key}-${column.key}` as Position;

  return (
    <Button
      onClick={() => {
        setPosition(value);
        Toast.manager.add({ title: `Toasts now appear ${value}` });
      }}
      variant={value === position ? 'default' : 'outline'}
    >
      {value}
    </Button>
  );
}

function PromiseCell({ column, row }: ComponentMatrixCellProps) {
  const toast = Toast.useToast();

  return (
    <Button
      onClick={() =>
        toast
          .promise(
            wait(2000, row.key === 'rejects'),
            column.key === 'string'
              ? {
                  error: 'Could not publish.',
                  loading: 'Publishing your post…',
                  success: 'Your post is live.',
                }
              : {
                  error: { description: 'Try again later.', title: 'Failed' },
                  loading: { description: 'Publishing your post…', title: 'Busy' },
                  success: { description: 'Your post is live.', title: 'Published' },
                },
          )
          .catch(() => undefined)
      }
      variant="outline"
    >
      Publish
    </Button>
  );
}

function TypeCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Button
      onClick={() => {
        const id = Toast.manager.add({
          actionProps:
            column.key === 'action'
              ? { children: 'Undo', onClick: () => Toast.manager.close(id) }
              : undefined,
          description: column.key === 'title' ? undefined : 'Your changes have been saved.',
          title: `${row.label} toast`,
          type: row.key === 'default' ? undefined : row.key,
        });
      }}
      variant="outline"
    >
      Show
    </Button>
  );
}

function wait(ms: number, fail = false) {
  return new Promise<void>((resolve, reject) =>
    setTimeout(() => (fail ? reject(new Error('Failed')) : resolve()), ms),
  );
}

/**
 * Mount one `Toast.Provider` near the root of the app: the decorator stands for
 * it here. A component under it adds toasts with `Toast.useToast()`.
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

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => {
    const state = React.useState<Position>('bottom-right');

    return (
      <PositionContext.Provider value={state}>
        <Toast.Provider position={state[0]}>
          <Story.Layout className="max-w-5xl" title="Toast">
            <Story.Section title="Types">
              <Story.Matrix Cell={TypeCell} columns={CONTENT_COLUMNS} rows={TYPE_ROWS} />
            </Story.Section>

            <Story.Section title="Promise states">
              <Story.Matrix Cell={PromiseCell} columns={MESSAGE_COLUMNS} rows={OUTCOME_ROWS} />
            </Story.Section>

            <Story.Section title="Positions">
              <Story.Matrix Cell={PositionCell} columns={HORIZONTAL_COLUMNS} rows={VERTICAL_ROWS} />
            </Story.Section>
          </Story.Layout>
        </Toast.Provider>
      </PositionContext.Provider>
    );
  },
};
