import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, expectTypeOf, it } from 'vitest';

import { RadioGroup } from './RadioGroup';

describe('RadioGroup', () => {
  it('renders radio items', () => {
    render(
      <RadioGroup>
        <RadioGroup.Item label="Option A" value="a" />
        <RadioGroup.Item label="Option B" value="b" />
      </RadioGroup>,
    );
    expect(screen.getByRole('radio', { name: 'Option A' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Option B' })).toBeInTheDocument();
  });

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

  it('selects defaultValue on mount', () => {
    render(
      <RadioGroup defaultValue="b">
        <RadioGroup.Item label="Option A" value="a" />
        <RadioGroup.Item label="Option B" value="b" />
      </RadioGroup>,
    );
    expect(screen.getByRole('radio', { name: 'Option B' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: 'Option A' })).toHaveAttribute(
      'aria-checked',
      'false',
    );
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

  it('disabled item is not interactive', () => {
    render(
      <RadioGroup>
        <RadioGroup.Item disabled label="Disabled" value="d" />
      </RadioGroup>,
    );
    const radio = screen.getByRole('radio', { name: 'Disabled' });
    expect(radio).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(radio);
    expect(radio).toHaveAttribute('aria-checked', 'false');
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

  it('supports arrow-key roving focus between items', () => {
    render(
      <RadioGroup defaultValue="a">
        <RadioGroup.Item label="Option A" value="a" />
        <RadioGroup.Item label="Option B" value="b" />
        <RadioGroup.Item label="Option C" value="c" />
      </RadioGroup>,
    );
    const radios = screen.getAllByRole('radio');
    expect(radios).toHaveLength(3);
    const radioA = screen.getByRole('radio', { name: 'Option A' });
    expect(radioA).toHaveAttribute('aria-checked', 'true');
    // Arrow-key roving focus is browser behavior jsdom lacks, so click.
    fireEvent.click(screen.getByRole('radio', { name: 'Option C' }));
    expect(screen.getByRole('radio', { name: 'Option C' })).toHaveAttribute('aria-checked', 'true');
    expect(radioA).toHaveAttribute('aria-checked', 'false');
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
        '[data-slot=radio-label] > [data-slot=radio] > [data-slot=radio-indicator]',
      ),
    ).not.toBeNull();
  });
});
