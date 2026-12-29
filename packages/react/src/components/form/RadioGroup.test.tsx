import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, expectTypeOf, it } from 'vitest';

import { RadioGroup } from './RadioGroup';

describe('RadioGroup', () => {
  it('checks none on a null value, and hands back a checked value with its type', () => {
    function Species() {
      const [species, setSpecies] = React.useState<'cat' | 'dog' | null>(null);

      return (
        <RadioGroup
          onValueChange={(value) => {
            expectTypeOf(value).toEqualTypeOf<'cat' | 'dog'>();
            setSpecies(value);
          }}
          value={species}
        >
          <RadioGroup.Item label="Cat" value="cat" />
        </RadioGroup>
      );
    }

    render(<Species />);
    const cat = screen.getByRole('radio', { name: 'Cat' });

    expect(cat).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(cat);
    expect(cat).toHaveAttribute('aria-checked', 'true');
  });

  it('supports compact item sizing', () => {
    render(
      <RadioGroup>
        <RadioGroup.Item label="Compact" size="sm" value="compact" />
      </RadioGroup>,
    );

    expect(screen.getByRole('radio', { name: 'Compact' })).toHaveAttribute('data-size', 'sm');
  });

  it('selecting one item deselects the others', () => {
    render(
      <RadioGroup defaultValue="a">
        <RadioGroup.Item label="Option A" value="a" />
        <RadioGroup.Item label="Option B" value="b" />
      </RadioGroup>,
    );
    const radioB = screen.getByRole('radio', { name: 'Option B' });
    fireEvent.click(radioB);
    expect(radioB).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: 'Option A' })).toHaveAttribute(
      'aria-checked',
      'false',
    );
  });

  it('clicking the label selects its item', () => {
    render(
      <RadioGroup>
        <RadioGroup.Item label="Option A" value="a" />
      </RadioGroup>,
    );
    const label = screen.getByText('Option A');
    const radio = screen.getByRole('radio', { name: 'Option A' });
    expect(radio).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(label);
    expect(radio).toHaveAttribute('aria-checked', 'true');
  });

  it('fades the label when its item is disabled', () => {
    render(
      <RadioGroup>
        <RadioGroup.Item disabled label="Disabled" value="d" />
        <RadioGroup.Item label="Enabled" value="e" />
      </RadioGroup>,
    );
    // jsdom loads no stylesheet, so check that the selector of `label-disabled` matches.
    expect(screen.getByText('Disabled').closest('label:has(> input:disabled)')).not.toBeNull();
    expect(screen.getByText('Enabled').closest('label:has(> input:disabled)')).toBeNull();
  });

  it('disabled unlabeled item is not interactive', () => {
    render(
      <RadioGroup>
        <RadioGroup.Item aria-label="Hidden" disabled value="d" />
      </RadioGroup>,
    );
    const radio = screen.getByRole('radio', { name: 'Hidden' });
    expect(radio).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(radio);
    expect(radio).toHaveAttribute('aria-checked', 'false');
  });

  it('renders the parts its styles can reach', () => {
    const { container } = render(
      <RadioGroup defaultValue="a">
        <RadioGroup.Item label="Option A" value="a" />
      </RadioGroup>,
    );
    expect(
      container.querySelector(
        '[data-slot=radio-group-label] > [data-slot=radio-group-item] > [data-slot=radio-group-indicator]',
      ),
    ).not.toBeNull();
  });
});
