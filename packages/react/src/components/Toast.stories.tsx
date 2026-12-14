import type { Meta, StoryObj } from '@storybook/react-vite';

import * as React from 'react';

import { Button } from './Button';
import { Story } from './helpers/Story';
import { Text } from './Text';
import { Toast, type ToastProviderProps } from './Toast';

const meta = {
  component: Toast.Provider,
  title: 'components/Toast',
} satisfies Meta<typeof Toast.Provider>;

export default meta;
type Position = NonNullable<ToastProviderProps['position']>;
type StoryDefinition = StoryObj<typeof meta>;

const POSITIONS: Position[] = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
];

const TYPES = [
  {
    description: 'Your changes have been saved.',
    title: 'Saved',
    type: 'success',
  },
  {
    description: 'We could not reach the server.',
    title: 'Upload failed',
    type: 'error',
  },
  {
    description: 'Your session expires in 5 minutes.',
    title: 'Heads up',
    type: 'warning',
  },
  {
    description: 'A new version is available.',
    title: 'Update ready',
    type: 'info',
  },
  {
    description: 'Neutral toasts render without an icon.',
    title: 'Event created',
    type: undefined,
  },
] as const;

function PromiseTriggers() {
  const toast = Toast.useToast();

  return (
    <div className="flex flex-wrap gap-3">
      <Button
        onClick={() =>
          toast.promise(wait(2000), {
            error: 'Could not publish.',
            loading: { description: 'Publishing your post…', title: 'Busy' },
            success: { description: 'Your post is live.', title: 'Published' },
          })
        }
        variant="outline"
      >
        Promise (resolves)
      </Button>
      <Button
        onClick={() =>
          toast
            .promise(wait(2000, true), {
              error: { description: 'Try again later.', title: 'Failed' },
              loading: { description: 'Publishing your post…', title: 'Busy' },
              success: 'Your post is live.',
            })
            .catch(() => undefined)
        }
        variant="outline"
      >
        Promise (rejects)
      </Button>
    </div>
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

/** `actionProps` adds a button to the toast, here to undo and close it. */
export const WithAction: StoryDefinition = {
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
        onClick={() => {
          const id = toast.add({
            actionProps: { children: 'Undo', onClick: () => toast.close(id) },
            description: 'The file was moved to the trash.',
            title: 'File deleted',
          });
        }}
        variant="outline"
      >
        Delete file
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

/** `Toast.manager` adds a toast from anywhere, including outside React. */
export const WithManager: StoryDefinition = {
  render: () => (
    <Toast.Provider position="top-center">
      <Button
        onClick={() =>
          Toast.manager.add({
            description: 'A new version is available.',
            title: 'Update ready',
            type: 'info',
          })
        }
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
    const [position, setPosition] = React.useState<Position>('bottom-right');

    return (
      <Toast.Provider position={position}>
        <Story.Layout className="max-w-5xl" title="Toast">
          <Story.Section title="Types (global manager)">
            <Text className="mb-4" tone="muted">
              <Text as="code" variant="code">
                Toast.manager.add()
              </Text>{' '}
              works anywhere, including outside React.
            </Text>
            <div className="flex flex-wrap gap-3">
              {TYPES.map(({ description, title, type }) => (
                <Button
                  key={title}
                  onClick={() => Toast.manager.add({ description, title, type })}
                  variant="outline"
                >
                  {type ?? 'default'}
                </Button>
              ))}
            </div>
          </Story.Section>

          <Story.Section title="Promise states (Toast.useToast)">
            <PromiseTriggers />
          </Story.Section>

          <Story.Section title="Position">
            <div className="flex flex-wrap gap-3">
              {POSITIONS.map((value) => (
                <Button
                  key={value}
                  onClick={() => {
                    setPosition(value);
                    Toast.manager.add({ title: `Toasts now appear ${value}` });
                  }}
                  variant={value === position ? 'default' : 'outline'}
                >
                  {value}
                </Button>
              ))}
            </div>
          </Story.Section>
        </Story.Layout>
      </Toast.Provider>
    );
  },
};
