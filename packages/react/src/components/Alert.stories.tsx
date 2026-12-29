import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconInfoCircle,
  IconTerminal2,
} from '@tabler/icons-react';

import { Alert, type AlertProps } from './Alert';
import { Button } from './Button';
import { type ComponentMatrixCellProps, Story } from './helpers/Story';

const meta = {
  component: Alert,
  subcomponents: {
    'Alert.Action': Alert.Action,
    'Alert.Description': Alert.Description,
    'Alert.Icon': Alert.Icon,
    'Alert.Title': Alert.Title,
  },
  title: 'Feedback/Alert',
} satisfies Meta<typeof Alert>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const CONTENT_COLUMNS = [
  { description: 'Icon, title and description', key: 'description', label: 'With description' },
  { description: 'Icon and title', key: 'title', label: 'Title only' },
  { description: 'Title and description', key: 'no-icon', label: 'Without icon' },
  { description: 'Under the text, in a narrow alert', key: 'action', label: 'With action' },
];

const WIDTH_COLUMNS = [
  { description: '280px: the action goes under the text', key: 'w-70', label: 'Narrow' },
  { description: '416px: the action goes beside it', key: 'w-104', label: 'Wide' },
];

const WIDTH_ROWS = [
  { key: 'description', label: 'With description' },
  { key: 'title', label: 'Title only' },
];

const VARIANT_ROWS = [
  { key: 'default', label: 'Default' },
  { key: 'info', label: 'Info' },
  { key: 'success', label: 'Success' },
  { key: 'warning', label: 'Warning' },
  { key: 'destructive', label: 'Destructive' },
];

const CONTENT: Record<string, { description: string; icon: typeof IconInfoCircle; title: string }> =
  {
    default: {
      description: 'You can add components to your app using the CLI.',
      icon: IconTerminal2,
      title: 'Heads up!',
    },
    destructive: {
      description: 'We could not reach the server. Check your connection.',
      icon: IconAlertCircle,
      title: 'Something went wrong',
    },
    info: {
      description: 'A new version is available. Reload to get the latest.',
      icon: IconInfoCircle,
      title: 'Update available',
    },
    success: {
      description: 'Your changes have been saved and published.',
      icon: IconCircleCheck,
      title: 'Saved',
    },
    warning: {
      description: 'Your trial ends in 3 days. Add a payment method to continue.',
      icon: IconAlertTriangle,
      title: 'Trial ending soon',
    },
  };

function AlertCell({ column, row }: ComponentMatrixCellProps) {
  const { description, icon: Icon, title } = CONTENT[row.key];

  return (
    <Alert className="w-52" variant={row.key as NonNullable<AlertProps['variant']>}>
      {column.key === 'no-icon' ? null : (
        <Alert.Icon>
          <Icon />
        </Alert.Icon>
      )}
      <Alert.Title>{title}</Alert.Title>
      {column.key === 'title' ? null : <Alert.Description>{description}</Alert.Description>}
      {column.key === 'action' ? (
        <Alert.Action>
          <Button size="sm" variant="outline">
            Details
          </Button>
        </Alert.Action>
      ) : null}
    </Alert>
  );
}

function AlertWidthCell({ column, row }: ComponentMatrixCellProps) {
  return (
    <Alert className={column.key}>
      <Alert.Icon>
        <IconInfoCircle />
      </Alert.Icon>
      <Alert.Title>Update available</Alert.Title>
      {row.key === 'title' ? null : (
        <Alert.Description>Reload to get the latest version.</Alert.Description>
      )}
      <Alert.Action>
        <Button variant="outline">Reload</Button>
      </Alert.Action>
    </Alert>
  );
}

/**
 * `role="alert"` announces a failure that follows a user action, `role="status"`
 * a confirmation. A notice that is on the page from the start takes no role.
 */
export const Default: StoryDefinition = {
  render: () => (
    <Alert role="alert" variant="destructive">
      <Alert.Icon>
        <IconAlertCircle />
      </Alert.Icon>
      <Alert.Title>Payment failed</Alert.Title>
      <Alert.Description>
        Your card was declined. Update your billing details to retry.
      </Alert.Description>
      <Alert.Action>
        <Button variant="outline">Retry</Button>
      </Alert.Action>
    </Alert>
  ),
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="Alert">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={AlertCell}
          columns={CONTENT_COLUMNS}
          rows={VARIANT_ROWS}
          title="Variants"
        />
        <Story.Matrix
          Cell={AlertWidthCell}
          cellWidth="28rem"
          columns={WIDTH_COLUMNS}
          rows={WIDTH_ROWS}
          title="Action, by the width of the alert"
        />
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
