import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Table } from './Table';

describe('Table', () => {
  it('styles the table with className and its scrolling container with classNames', () => {
    render(
      <Table className="table-fixed" classNames={{ container: 'max-h-80' }}>
        <Table.Caption>Deployments</Table.Caption>
      </Table>,
    );
    const table = screen.getByRole('table', { name: 'Deployments' });

    expect(table).toHaveClass('table-fixed');
    expect(table.parentElement).toHaveClass('max-h-80');
  });

  it('names its scrolling area with containerProps', () => {
    render(
      <Table containerProps={{ 'aria-label': 'Deployments', role: 'region', tabIndex: 0 }}>
        <Table.Caption>Last 24 hours</Table.Caption>
      </Table>,
    );

    expect(screen.getByRole('region', { name: 'Deployments' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByText('Last 24 hours')).toHaveClass('text-start');
  });

  it('gives a hover color to the rows of its body, which a row can replace', () => {
    render(
      <Table>
        <Table.Header data-testid="header" />
        <Table.Body data-testid="body">
          <Table.Row data-testid="row" />
          <Table.Row className="hover:bg-accent" data-testid="custom" />
        </Table.Body>
      </Table>,
    );

    expect(screen.getByTestId('body')).toHaveClass('[--table-row-hover:var(--muted)]');
    expect(screen.getByTestId('header')).not.toHaveClass('[--table-row-hover:var(--muted)]');
    expect(screen.getByTestId('row')).toHaveClass('hover:bg-(--table-row-hover)');
    expect(screen.getByTestId('custom')).not.toHaveClass('hover:bg-(--table-row-hover)');
  });
});
