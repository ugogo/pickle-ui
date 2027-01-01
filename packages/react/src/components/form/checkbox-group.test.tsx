import { Field } from '@base-ui/react/field';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Checkbox } from './checkbox';
import { CheckboxGroup } from './checkbox-group';

const frameworks = ['next', 'vite', 'astro'];

describe('CheckboxGroup', () => {
  it('renders a named group of checkboxes', () => {
    render(
      <CheckboxGroup aria-label="Frameworks" defaultValue={['vite']}>
        <Checkbox label="Next.js" value="next" />
        <Checkbox label="Vite" value="vite" />
      </CheckboxGroup>,
    );

    const group = screen.getByRole('group', { name: 'Frameworks' });

    expect(group).toHaveAttribute('data-slot', 'checkbox-group');
    expect(screen.getByRole('checkbox', { name: 'Vite' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Next.js' })).not.toBeChecked();
  });

  it('keeps its aria-label inside a labelled field', () => {
    render(
      <Field.Root>
        <Field.Label>Stack</Field.Label>
        <CheckboxGroup aria-label="Frameworks">
          <Checkbox label="Vite" value="vite" />
        </CheckboxGroup>
      </Field.Root>,
    );

    expect(screen.getByRole('group', { name: 'Frameworks' })).toBeInTheDocument();
  });

  it('checks and clears every value from a parent checkbox', () => {
    render(
      <CheckboxGroup allValues={frameworks} aria-label="Frameworks" defaultValue={['next']}>
        <Checkbox label="All frameworks" parent />
        <Checkbox label="Next.js" value="next" />
        <Checkbox label="Vite" value="vite" />
        <Checkbox label="Astro" value="astro" />
      </CheckboxGroup>,
    );
    const parent = screen.getByRole('checkbox', { name: 'All frameworks' });

    expect(parent).toHaveAttribute('aria-checked', 'mixed');

    fireEvent.click(parent);
    for (const name of ['Next.js', 'Vite', 'Astro']) {
      expect(screen.getByRole('checkbox', { name })).toBeChecked();
    }

    fireEvent.click(parent);
    for (const name of ['Next.js', 'Vite', 'Astro']) {
      expect(screen.getByRole('checkbox', { name })).not.toBeChecked();
    }
  });
});
