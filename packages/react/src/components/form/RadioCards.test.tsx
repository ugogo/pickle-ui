import { zodResolver } from '@hookform/resolvers/zod';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import { z } from 'zod/v4';

import { Form } from './Form';
import { RadioCards } from './RadioCards';

describe('RadioCards', () => {
  it('names the group and each card from its text', () => {
    render(
      <RadioCards aria-label="Species">
        <RadioCards.Item value="cat">
          <svg aria-hidden />
          Cat
        </RadioCards.Item>
        <RadioCards.Item value="dog">Dog</RadioCards.Item>
      </RadioCards>,
    );

    expect(screen.getByRole('radiogroup', { name: 'Species' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Cat' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Dog' })).toBeInTheDocument();
  });

  it('checks none on a null value, and hands back a checked value with its type', () => {
    function Species() {
      const [species, setSpecies] = React.useState<'cat' | 'dog' | null>(null);

      return (
        <RadioCards
          onValueChange={(value) => {
            expectTypeOf(value).toEqualTypeOf<'cat' | 'dog'>();
            setSpecies(value);
          }}
          value={species}
        >
          <RadioCards.Item value="cat">Cat</RadioCards.Item>
        </RadioCards>
      );
    }

    render(<Species />);
    const cat = screen.getByRole('radio', { name: 'Cat' });

    expect(cat).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(cat);
    expect(cat).toHaveAttribute('aria-checked', 'true');
  });

  it('checks the card the user clicks and unchecks the others', () => {
    render(
      <RadioCards defaultValue="cat">
        <RadioCards.Item value="cat">Cat</RadioCards.Item>
        <RadioCards.Item value="dog">Dog</RadioCards.Item>
      </RadioCards>,
    );
    const cat = screen.getByRole('radio', { name: 'Cat' });
    const dog = screen.getByRole('radio', { name: 'Dog' });

    expect(cat).toHaveAttribute('data-checked');
    fireEvent.click(screen.getByText('Dog'));
    expect(dog).toHaveAttribute('aria-checked', 'true');
    expect(dog).toHaveAttribute('data-checked');
    expect(cat).toHaveAttribute('data-unchecked');
  });

  it('ignores a click on a disabled card', () => {
    render(
      <RadioCards>
        <RadioCards.Item disabled value="fish">
          Fish
        </RadioCards.Item>
      </RadioCards>,
    );
    const fish = screen.getByRole('radio', { name: 'Fish' });

    fireEvent.click(fish);
    expect(fish).toHaveAttribute('aria-checked', 'false');
    expect(fish).toHaveAttribute('data-disabled');
  });

  it('renders its parts with their slots, the card being the radio', () => {
    const { container } = render(
      <RadioCards className="grid-cols-2" defaultValue="pro">
        <RadioCards.Item className="items-start" value="pro">
          <RadioCards.Indicator />
          Pro
        </RadioCards.Item>
      </RadioCards>,
    );
    const card = screen.getByRole('radio', { name: 'Pro' });

    expect(container.querySelector('[data-slot=radio-cards]')).toHaveClass('grid', 'grid-cols-2');
    expect(card).toHaveAttribute('data-slot', 'radio-card');
    expect(card).toHaveClass('items-start');
    expect(card.querySelector('[data-slot=radio-card-indicator]')).toHaveAttribute('data-checked');
  });

  it('keeps the indicator mounted while unchecked, so its circle shows', () => {
    render(
      <RadioCards>
        <RadioCards.Item value="pro">
          <RadioCards.Indicator />
          Pro
        </RadioCards.Item>
      </RadioCards>,
    );

    expect(
      screen.getByRole('radio').querySelector('[data-slot=radio-card-indicator]'),
    ).toHaveAttribute('data-unchecked');
  });

  it('renders another element through render', () => {
    render(
      <RadioCards>
        <RadioCards.Item render={<button type="button" />} value="cat">
          Cat
        </RadioCards.Item>
      </RadioCards>,
    );

    expect(screen.getByRole('radio', { name: 'Cat' }).tagName).toBe('BUTTON');
  });
});

describe('Form.RadioCards', () => {
  function PlanForm({ onSubmit = vi.fn() }: { onSubmit?: (values: { plan: string }) => void }) {
    const form = useForm({
      defaultValues: { plan: '' },
      mode: 'onBlur',
      resolver: zodResolver(z.object({ plan: z.string().min(1, 'Pick a plan.') })),
    });

    return (
      <Form form={form} onSubmit={onSubmit}>
        <Form.Field description="Change it at any time." label="Plan" name="plan">
          <Form.RadioCards>
            <Form.RadioCards.Item value="solo">Solo</Form.RadioCards.Item>
            <Form.RadioCards.Item value="family">Family</Form.RadioCards.Item>
          </Form.RadioCards>
        </Form.Field>
        <Form.Button type="submit">Continue</Form.Button>
      </Form>
    );
  }

  it('is named by the field label, and each card keeps an id of its own', () => {
    render(<PlanForm />);
    const [solo, family] = screen.getAllByRole('radio');

    expect(screen.getByRole('radiogroup', { name: 'Plan' })).toBeInTheDocument();
    expect(solo.id).not.toBe(family.id);
    expect(screen.getByRole('radio', { name: 'Solo' })).toHaveAccessibleDescription(
      'Change it at any time.',
    );
  });

  it('submits the checked card', async () => {
    const onSubmit = vi.fn();
    render(<PlanForm onSubmit={onSubmit} />);

    fireEvent.click(screen.getByRole('radio', { name: 'Family' }));
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    expect(onSubmit.mock.calls[0][0]).toEqual({ plan: 'family' });
  });

  it('validates once the focus leaves the group, and marks every card invalid', async () => {
    render(<PlanForm />);
    const group = screen.getByRole('radiogroup', { name: 'Plan' });
    const [solo, family] = screen.getAllByRole('radio');

    fireEvent.blur(solo, { relatedTarget: family });
    await React.act(async () => {});
    expect(group).not.toHaveAttribute('aria-invalid', 'true');

    fireEvent.blur(family);
    expect(await screen.findByText('Pick a plan.')).toBeInTheDocument();
    for (const radio of screen.getAllByRole('radio')) {
      expect(radio).toHaveAttribute('aria-invalid', 'true');
    }
  });
});
