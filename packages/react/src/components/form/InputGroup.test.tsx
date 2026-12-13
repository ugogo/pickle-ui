import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Checkbox } from './Checkbox';
import { InputGroup } from './InputGroup';
import { RadioGroup } from './RadioGroup';
import { Switch } from './Switch';

describe('InputGroup', () => {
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
  });

  it('leaves the focus alone when a control in an addon is pressed', () => {
    render(
      <InputGroup>
        <InputGroup.Input aria-label="Search" />
        <InputGroup.Addon>
          <InputGroup.Button>Clear</InputGroup.Button>
          <Checkbox label="Regex" />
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
      screen.getByRole('switch', { name: 'Live' }),
      screen.getByRole('radio', { name: 'All' }),
    ]) {
      fireEvent.mouseDown(control);
      expect(screen.getByRole('textbox', { name: 'Search' })).not.toHaveFocus();
    }
  });
});
