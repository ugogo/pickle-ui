import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Select } from './Select';

/** A mouse press on an option: Base UI ignores a click that didn't start on it. */
function pick(name: string) {
  const option = screen.getByRole('option', { name });

  fireEvent.pointerDown(option, { pointerType: 'mouse' });
  fireEvent.click(option);
}

describe('Select', () => {
  it('renders item labels in the trigger instead of raw values', () => {
    render(
      <Select defaultValue="designer">
        <Select.Trigger>
          <Select.Value placeholder="Select a role" />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="designer">Designer</Select.Item>
          <Select.Item value="engineer">Engineer</Select.Item>
        </Select.Content>
      </Select>,
    );

    expect(screen.getByRole('combobox')).toHaveTextContent('Designer');
    expect(screen.getByRole('combobox')).not.toHaveTextContent('designer');
  });

  it('supports children as item labels', () => {
    render(
      <Select defaultValue="light">
        <Select.Trigger>
          <Select.Value placeholder="Theme" />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="light">Light</Select.Item>
          <Select.Item value="dark">Dark</Select.Item>
        </Select.Content>
      </Select>,
    );

    expect(screen.getByRole('combobox')).toHaveTextContent('Light');
  });

  it('keeps the hover border treatment while open', () => {
    render(
      <Select defaultOpen>
        <Select.Trigger>
          <Select.Value placeholder="Theme" />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="light">Light</Select.Item>
        </Select.Content>
      </Select>,
    );

    expect(screen.getByRole('combobox')).toHaveAttribute('data-popup-open');
    expect(screen.getByRole('combobox')).toHaveClass('data-popup-open:border-ring/50');
  });

  it('labels the trigger with Select.Label', () => {
    render(
      <Select>
        <Select.Label>Role</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Select a role" />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="designer">Designer</Select.Item>
        </Select.Content>
      </Select>,
    );

    expect(screen.getByRole('combobox', { name: 'Role' })).toBeInTheDocument();
    expect(screen.getByText('Role')).toHaveAttribute('data-slot', 'select-label');
  });

  it('renders group labels separately from Select.Label', () => {
    render(
      <Select defaultOpen defaultValue="light">
        <Select.Trigger>
          <Select.Value placeholder="Theme" />
        </Select.Trigger>
        <Select.Content>
          <Select.Group>
            <Select.GroupLabel>Appearance</Select.GroupLabel>
            <Select.Item value="light">Light</Select.Item>
          </Select.Group>
        </Select.Content>
      </Select>,
    );

    expect(screen.getByText('Appearance')).toHaveAttribute('data-slot', 'select-group-label');
    expect(screen.getByRole('combobox')).toHaveTextContent('Light');
  });

  it('renders the parts its styles can reach', () => {
    const { container } = render(
      <Select defaultOpen defaultValue="a">
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="a">A</Select.Item>
        </Select.Content>
      </Select>,
    );
    expect(
      container.querySelector('[data-slot=select-trigger] > [data-slot=select-trigger-icon]'),
    ).not.toBeNull();
    expect(
      document.querySelector('[data-slot=select-item] > [data-slot=select-item-indicator]'),
    ).not.toBeNull();
  });

  it('types the value from its type argument', () => {
    type Role = 'designer' | 'engineer';
    const onValueChange = vi.fn((value: null | Role) => value);

    render(
      <Select<Role> defaultOpen onValueChange={onValueChange}>
        <Select.Trigger>
          <Select.Value placeholder="Role" />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="engineer">Engineer</Select.Item>
        </Select.Content>
      </Select>,
    );
    pick('Engineer');

    expect(onValueChange).toHaveBeenCalledWith('engineer', expect.anything());
  });

  it('offsets the popup along its alignment axis', () => {
    render(
      <Select defaultOpen>
        <Select.Trigger>
          <Select.Value placeholder="Theme" />
        </Select.Trigger>
        <Select.Content align="start" alignOffset={8}>
          <Select.Item value="light">Light</Select.Item>
        </Select.Content>
      </Select>,
    );

    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('shows the label of an item that sits in a component of its own, from items', () => {
    function RoleItem({ label, value }: { label: string; value: string }) {
      return <Select.Item value={value}>{label}</Select.Item>;
    }

    render(
      <Select defaultValue="engineer" items={{ designer: 'Designer', engineer: 'Engineer' }}>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <RoleItem label="Designer" value="designer" />
          <RoleItem label="Engineer" value="engineer" />
        </Select.Content>
      </Select>,
    );

    expect(screen.getByRole('combobox')).toHaveTextContent('Engineer');
  });

  it('selects several values with multiple', () => {
    const onValueChange = vi.fn();

    render(
      <Select defaultOpen defaultValue={['light']} multiple onValueChange={onValueChange}>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="light">Light</Select.Item>
          <Select.Item value="dark">Dark</Select.Item>
        </Select.Content>
      </Select>,
    );
    pick('Dark');

    expect(onValueChange).toHaveBeenCalledWith(['light', 'dark'], expect.anything());
  });

  it('scrolls the list, where Base UI looks for the scroll arrows', () => {
    render(
      <Select defaultOpen>
        <Select.Trigger>
          <Select.Value placeholder="Theme" />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="light">Light</Select.Item>
        </Select.Content>
      </Select>,
    );

    expect(screen.getByRole('listbox')).toHaveClass('overflow-y-auto');
    expect(document.querySelector('[data-slot=select-content]')).not.toHaveClass('overflow-y-auto');
  });

  it('renders its popup in the portal container', () => {
    const container = document.createElement('div');

    document.body.append(container);
    render(
      <Select defaultOpen>
        <Select.Trigger aria-label="Theme">
          <Select.Value />
        </Select.Trigger>
        <Select.Content portalProps={{ container }}>
          <Select.Item value="light">Light</Select.Item>
        </Select.Content>
      </Select>,
    );

    expect(container).toContainElement(screen.getByRole('option', { name: 'Light' }));
    container.remove();
  });
});
