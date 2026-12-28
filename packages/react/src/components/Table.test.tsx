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
});
