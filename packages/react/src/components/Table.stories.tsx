import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from './Badge';
import { Story } from './helpers/Story';
import { Table } from './Table';
import { Text } from './Text';

const meta = {
  component: Table,
  title: 'components/Table',
} satisfies Meta<typeof Table>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const deployments = [
  {
    branch: 'main',
    environment: 'Production',
    id: 'dep-1042',
    status: 'Success',
    statusVariant: 'success' as const,
  },
  {
    branch: 'release/2.4',
    environment: 'Staging',
    id: 'dep-1041',
    status: 'Running',
    statusVariant: 'info' as const,
  },
  {
    branch: 'feat/billing',
    environment: 'Preview',
    id: 'dep-1040',
    status: 'Failed',
    statusVariant: 'error' as const,
  },
];

export const Default: StoryDefinition = {
  render: () => {
    const rows = [
      {
        branch: 'main',
        environment: 'Production',
        id: 'dep-1042',
        status: 'Success',
        variant: 'success',
      },
      {
        branch: 'release/2.4',
        environment: 'Staging',
        id: 'dep-1041',
        status: 'Running',
        variant: 'info',
      },
      {
        branch: 'feat/billing',
        environment: 'Preview',
        id: 'dep-1040',
        status: 'Failed',
        variant: 'error',
      },
    ] as const;

    return (
      <Table aria-label="Deployments">
        <Table.Header>
          <Table.Row>
            <Table.Head>Deployment</Table.Head>
            <Table.Head>Environment</Table.Head>
            <Table.Head>Branch</Table.Head>
            <Table.Head>Status</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {rows.map((row) => (
            <Table.Row key={row.id}>
              <Table.Cell>
                <Text variant="code">{row.id}</Text>
              </Table.Cell>
              <Table.Cell>{row.environment}</Table.Cell>
              <Table.Cell>
                <Text variant="code">{row.branch}</Text>
              </Table.Cell>
              <Table.Cell>
                <Badge variant={row.variant}>{row.status}</Badge>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    );
  },
};

/** A caption names the table, so it takes no `aria-label`. */
export const WithCaption: StoryDefinition = {
  render: () => (
    <Table>
      <Table.Caption>Members of the Brine workspace</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.Head>Name</Table.Head>
          <Table.Head>Role</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Maya Chen</Table.Cell>
          <Table.Cell>Owner</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Alex Rivera</Table.Cell>
          <Table.Cell>Editor</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
};

export const WithFooter: StoryDefinition = {
  render: () => (
    <Table aria-label="Invoice">
      <Table.Header>
        <Table.Row>
          <Table.Head>Item</Table.Head>
          <Table.Head className="text-end">Amount</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Team plan, 8 seats</Table.Cell>
          <Table.Cell className="text-end">$96.00</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Extra storage</Table.Cell>
          <Table.Cell className="text-end">$12.00</Table.Cell>
        </Table.Row>
      </Table.Body>
      <Table.Footer>
        <Table.Row>
          <Table.Cell>Total</Table.Cell>
          <Table.Cell className="text-end">$108.00</Table.Cell>
        </Table.Row>
      </Table.Footer>
    </Table>
  ),
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-5xl" title="Table">
      <Story.Section title="Narrower than its columns">
        <div className="max-w-sm">
          <Table aria-label="Deployments with notes">
            <Table.Header>
              <Table.Row>
                <Table.Head>Deployment</Table.Head>
                <Table.Head>Branch</Table.Head>
                <Table.Head>Notes</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {deployments.map((deployment) => (
                <Table.Row key={deployment.id}>
                  <Table.Cell>{deployment.id}</Table.Cell>
                  <Table.Cell>{deployment.branch}</Table.Cell>
                  <Table.Cell className="min-w-64 whitespace-normal">
                    Long text opts in to wrapping with whitespace-normal.
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        </div>
      </Story.Section>
    </Story.Layout>
  ),
};
