import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from './Badge';
import { Story } from './helpers/Story';
import { Table } from './Table';
import { Text } from './Text';

const meta = {
  component: Table,
  parameters: { layout: 'fullscreen' },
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

export const All: StoryDefinition = {
  render: () => (
    <Story.Layout className="max-w-5xl" title="Table">
      <Story.Section title="Deployments">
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
            {deployments.map((deployment) => (
              <Table.Row key={deployment.id}>
                <Table.Cell>
                  <Text variant="code">{deployment.id}</Text>
                </Table.Cell>
                <Table.Cell>{deployment.environment}</Table.Cell>
                <Table.Cell>
                  <Text variant="code">{deployment.branch}</Text>
                </Table.Cell>
                <Table.Cell>
                  <Badge variant={deployment.statusVariant}>{deployment.status}</Badge>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </Story.Section>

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
