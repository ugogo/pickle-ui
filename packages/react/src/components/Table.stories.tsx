import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from './Badge';
import { Table } from './Table';
import { Text } from './Text';

const meta = {
  component: Table,
  subcomponents: {
    'Table.Body': Table.Body,
    'Table.Caption': Table.Caption,
    'Table.Cell': Table.Cell,
    'Table.Footer': Table.Footer,
    'Table.Head': Table.Head,
    'Table.Header': Table.Header,
    'Table.Row': Table.Row,
  },
  title: 'Content/Table',
} satisfies Meta<typeof Table>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

/** A caption names the table, so it takes no `aria-label`. */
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
      <Table>
        <Table.Caption>Deployments of the last 24 hours</Table.Caption>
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
        <Table.Footer>
          <Table.Row>
            <Table.Cell colSpan={3}>Total</Table.Cell>
            <Table.Cell>{rows.length} deployments</Table.Cell>
          </Table.Row>
        </Table.Footer>
      </Table>
    );
  },
};
