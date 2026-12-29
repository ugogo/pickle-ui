import { IconSearch } from '@tabler/icons-react';
import { fireEvent, render, screen } from '@testing-library/react';
import { createPortal } from 'react-dom';
import { describe, expect, it, vi } from 'vitest';

import { Checkbox } from './Checkbox';
import { InputGroup } from './InputGroup';
import { RadioGroup } from './RadioGroup';
import { Select } from './Select';
import { Switch } from './Switch';

describe('InputGroup', () => {
  it("gives an icon the addon's size, or the button's inside one", () => {
    const { container } = render(
      <InputGroup>
        <InputGroup.Addon>
          <InputGroup.Icon icon={IconSearch} />
        </InputGroup.Addon>
        <InputGroup.Input aria-label="Search" />
        <InputGroup.Button aria-label="Search">
          <InputGroup.Icon icon={IconSearch} />
        </InputGroup.Button>
      </InputGroup>,
    );

    const [inAddon, inButton] = container.querySelectorAll('[data-slot=input-group-icon]');
    expect(inAddon).toHaveClass('size-4', 'opacity-80');
    expect(inButton).toHaveClass('size-3.5', 'opacity-80');
  });

  it.each([
    ['sm', 'h-6.5'],
    ['md', 'h-7.5'],
    ['lg', 'h-8.5'],
  ] as const)('leaves room for the border of the group around a %s input', (size, height) => {
    render(
      <InputGroup>
        <InputGroup.Input aria-label="Search" size={size} />
      </InputGroup>,
    );

    expect(screen.getByRole('textbox', { name: 'Search' })).toHaveClass(height);
  });

  it('lets the className of InputGroup.Input set its height', () => {
    render(
      <InputGroup>
        <InputGroup.Input aria-label="Search" className="h-12" />
      </InputGroup>,
    );
    const input = screen.getByRole('textbox', { name: 'Search' });

    expect(input).toHaveClass('h-12');
    expect(input).not.toHaveClass('h-7.5');
  });

  it('focuses the input when an addon is pressed', () => {
    render(
      <InputGroup>
        <InputGroup.Input aria-label="Search" />
        <InputGroup.Addon>
          <InputGroup.Text>Results</InputGroup.Text>
        </InputGroup.Addon>
      </InputGroup>,
    );

    fireEvent.mouseDown(screen.getByText('Results'));

    expect(screen.getByRole('textbox', { name: 'Search' })).toHaveFocus();
    expect(screen.getByText('Results').parentElement).toHaveAttribute(
      'data-slot',
      'input-group-text',
    );
  });

  it("runs an addon's own onMouseDown before it focuses the input", () => {
    const handleMouseDown = vi.fn();

    render(
      <InputGroup>
        <InputGroup.Input aria-label="Search" />
        <InputGroup.Addon onMouseDown={(event) => event.preventDefault()}>
          Prevented
        </InputGroup.Addon>
        <InputGroup.Addon onMouseDown={handleMouseDown}>Results</InputGroup.Addon>
      </InputGroup>,
    );
    const input = screen.getByRole('textbox', { name: 'Search' });

    fireEvent.mouseDown(screen.getByText('Prevented'));
    expect(input).not.toHaveFocus();

    fireEvent.mouseDown(screen.getByText('Results'));
    expect(handleMouseDown).toHaveBeenCalledOnce();
    expect(input).toHaveFocus();
  });

  it('sets a button closer to the edge than text', () => {
    render(
      <InputGroup>
        <InputGroup.Input aria-label="Search" />
        <InputGroup.Button>Clear</InputGroup.Button>
        <InputGroup.Addon align="inline-end">.dev</InputGroup.Addon>
      </InputGroup>,
    );

    expect(screen.getByRole('button', { name: 'Clear' })).toHaveClass('me-1');
    expect(screen.getByRole('button', { name: 'Clear' })).toHaveAttribute(
      'data-align',
      'inline-end',
    );
    expect(screen.getByText('.dev').parentElement).toHaveClass('pe-3');
  });

  it('styles the button with the className of InputGroup.Button', () => {
    render(
      <InputGroup>
        <InputGroup.Input aria-label="Search" />
        <InputGroup.Button className="text-destructive">Clear</InputGroup.Button>
      </InputGroup>,
    );
    const button = screen.getByRole('button', { name: 'Clear' });

    expect(button).toHaveClass('text-destructive');
    expect(button).not.toHaveClass('text-foreground');
  });

  it('fades a disabled button with the frame alone', () => {
    render(
      <InputGroup data-testid="group">
        <InputGroup.Input aria-label="Search" disabled />
        <InputGroup.Button disabled>Clear</InputGroup.Button>
      </InputGroup>,
    );

    expect(screen.getByTestId('group')).toHaveClass(
      'field-disabled:**:[:disabled,[aria-disabled=true]]:opacity-100',
    );
  });

  it('leaves the focus alone when a control in an addon is pressed', () => {
    render(
      <InputGroup>
        <InputGroup.Input aria-label="Search" />
        <InputGroup.Addon>
          <InputGroup.Button>Clear</InputGroup.Button>
          <Checkbox label="Regex" />
          <Select>
            <Select.Trigger aria-label="Kind" />
          </Select>
          <Switch label="Live" />
          <RadioGroup aria-label="Scope">
            <RadioGroup.Item aria-label="All" value="all" />
          </RadioGroup>
        </InputGroup.Addon>
      </InputGroup>,
    );

    for (const control of [
      screen.getByRole('button', { name: 'Clear' }),
      screen.getByRole('checkbox', { name: 'Regex' }),
      screen.getByText('Regex'),
      screen.getByRole('combobox', { name: 'Kind' }),
      screen.getByRole('switch', { name: 'Live' }),
      screen.getByRole('radio', { name: 'All' }),
    ]) {
      fireEvent.mouseDown(control);
      expect(screen.getByRole('textbox', { name: 'Search' })).not.toHaveFocus();
    }
  });

  it('leaves the focus alone when a popup opened from an addon is pressed', () => {
    render(
      <InputGroup>
        <InputGroup.Input aria-label="Search" />
        <InputGroup.Addon>
          {createPortal(<div>Recent searches</div>, document.body)}
        </InputGroup.Addon>
      </InputGroup>,
    );

    const isDefaultAllowed = fireEvent.mouseDown(screen.getByText('Recent searches'));

    expect(isDefaultAllowed).toBe(true);
    expect(screen.getByRole('textbox', { name: 'Search' })).not.toHaveFocus();
  });

  it('focuses its textarea when an addon is pressed', () => {
    render(
      <InputGroup>
        <InputGroup.Textarea aria-label="Message" />
        <InputGroup.Addon align="inline-end">
          <InputGroup.Text>Markdown</InputGroup.Text>
        </InputGroup.Addon>
      </InputGroup>,
    );

    fireEvent.mouseDown(screen.getByText('Markdown'));

    const message = screen.getByRole('textbox', { name: 'Message' });

    expect(message).toHaveFocus();
    expect(message).toHaveAttribute('data-slot', 'input-group-textarea');
    expect(message).not.toHaveClass('border');
  });
});
