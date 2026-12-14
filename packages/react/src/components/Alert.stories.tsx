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
  title: 'components/Alert',
} satisfies Meta<typeof Alert>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const CONTENT_COLUMNS = [
  { description: 'Icon, title and description', key: 'description', label: 'With description' },
  { description: 'Icon and title', key: 'title', label: 'Title only' },
];

const VARIANT_ROWS = [
  { description: 'A neutral notice', key: 'default', label: 'Default' },
  { description: 'Something worth knowing', key: 'info', label: 'Info' },
  { description: 'An action that worked', key: 'success', label: 'Success' },
  { description: 'Something to act on soon', key: 'warning', label: 'Warning' },
  { description: 'A failure', key: 'destructive', label: 'Destructive' },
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
    <Alert className="w-full" variant={row.key as NonNullable<AlertProps['variant']>}>
      <Alert.Icon>
        <Icon />
      </Alert.Icon>
      <Alert.Title>{title}</Alert.Title>
      {column.key === 'description' ? <Alert.Description>{description}</Alert.Description> : null}
    </Alert>
  );
}

/**
 * `role="alert"` announces a failure that follows a user action. A notice that
 * is on the page from the start takes no role.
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

export const WithoutIcon: StoryDefinition = {
  render: () => (
    <Alert variant="info">
      <Alert.Title>Scheduled maintenance</Alert.Title>
      <Alert.Description>The dashboard is read-only on Sunday from 2 to 4 AM.</Alert.Description>
      <Alert.Action>
        <Button variant="ghost">Dismiss</Button>
      </Alert.Action>
    </Alert>
  ),
};

export const TitleOnly: StoryDefinition = {
  render: () => (
    <Alert role="status" variant="success">
      <Alert.Icon>
        <IconCircleCheck />
      </Alert.Icon>
      <Alert.Title>Invitation sent to 3 people.</Alert.Title>
    </Alert>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Alert">
      <Story.Section title="Variants">
        <Story.Matrix
          Cell={AlertCell}
          cellWidth="22rem"
          columns={CONTENT_COLUMNS}
          rows={VARIANT_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
