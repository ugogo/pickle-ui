import { zodResolver } from '@hookform/resolvers/zod';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod/v4';

import { CheckboxCards } from './CheckboxCards';
import { Form } from './Form';

describe('CheckboxCards', () => {
  it('names the group and each card from its text', () => {
    render(
      <CheckboxCards aria-label="Toppings">
        <CheckboxCards.Item value="cheese">
          <svg aria-hidden />
          Cheese
        </CheckboxCards.Item>
        <CheckboxCards.Item value="olives">Olives</CheckboxCards.Item>
      </CheckboxCards>,
    );

    expect(screen.getByRole('group', { name: 'Toppings' })).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Cheese' })).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Olives' })).toBeInTheDocument();
  });

  it('checks every card the user clicks, and unchecks one clicked again', () => {
    const onValueChange = vi.fn();
    render(
      <CheckboxCards defaultValue={['cheese']} onValueChange={onValueChange}>
        <CheckboxCards.Item value="cheese">Cheese</CheckboxCards.Item>
        <CheckboxCards.Item value="olives">Olives</CheckboxCards.Item>
      </CheckboxCards>,
    );
    const cheese = screen.getByRole('checkbox', { name: 'Cheese' });
    const olives = screen.getByRole('checkbox', { name: 'Olives' });

    fireEvent.click(screen.getByText('Olives'));
    expect(cheese).toHaveAttribute('data-checked');
    expect(olives).toHaveAttribute('data-checked');
    expect(onValueChange).toHaveBeenLastCalledWith(['cheese', 'olives'], expect.anything());

    fireEvent.click(cheese);
    expect(cheese).toHaveAttribute('data-unchecked');
    expect(onValueChange).toHaveBeenLastCalledWith(['olives'], expect.anything());
  });

  it('ignores a click on a disabled card', () => {
    render(
      <CheckboxCards>
        <CheckboxCards.Item disabled value="anchovies">
          Anchovies
        </CheckboxCards.Item>
      </CheckboxCards>,
    );
    const anchovies = screen.getByRole('checkbox', { name: 'Anchovies' });

    fireEvent.click(anchovies);
    expect(anchovies).toHaveAttribute('aria-checked', 'false');
    expect(anchovies).toHaveAttribute('data-disabled');
  });

  it('renders its parts with their slots, the card being the checkbox', () => {
    const { container } = render(
      <CheckboxCards className="grid-cols-2" defaultValue={['pro']}>
        <CheckboxCards.Item className="items-start" value="pro">
          <CheckboxCards.Indicator />
          Pro
        </CheckboxCards.Item>
      </CheckboxCards>,
    );
    const card = screen.getByRole('checkbox', { name: 'Pro' });

    expect(container.querySelector('[data-slot=checkbox-cards]')).toHaveClass(
      'grid',
      'grid-cols-2',
    );
    expect(card).toHaveAttribute('data-slot', 'checkbox-card');
    expect(card).toHaveClass('items-start');
    expect(card.querySelector('[data-slot=checkbox-card-indicator]')).toHaveAttribute(
      'data-checked',
    );
  });

  it('keeps the indicator mounted while unchecked, so its box shows', () => {
    render(
      <CheckboxCards>
        <CheckboxCards.Item value="pro">
          <CheckboxCards.Indicator />
          Pro
        </CheckboxCards.Item>
      </CheckboxCards>,
    );

    expect(
      screen.getByRole('checkbox').querySelector('[data-slot=checkbox-card-indicator]'),
    ).toHaveAttribute('data-unchecked');
  });

  it('renders another element through render', () => {
    render(
      <CheckboxCards>
        <CheckboxCards.Item render={<button type="button" />} value="cheese">
          Cheese
        </CheckboxCards.Item>
      </CheckboxCards>,
    );

    expect(screen.getByRole('checkbox', { name: 'Cheese' }).tagName).toBe('BUTTON');
  });
});

describe('Form.CheckboxCards', () => {
  function ToppingsForm({
    onSubmit = vi.fn(),
  }: {
    onSubmit?: (values: { toppings: string[] }) => void;
  }) {
    const form = useForm({
      defaultValues: { toppings: [] as string[] },
      mode: 'onBlur',
      resolver: zodResolver(z.object({ toppings: z.array(z.string()).min(1, 'Pick a topping.') })),
    });

    return (
      <Form form={form} onSubmit={onSubmit}>
        <Form.Field description="Pick as many as you like." label="Toppings" name="toppings">
          <Form.CheckboxCards>
            <Form.CheckboxCards.Item value="cheese">Cheese</Form.CheckboxCards.Item>
            <Form.CheckboxCards.Item value="olives">Olives</Form.CheckboxCards.Item>
          </Form.CheckboxCards>
        </Form.Field>
        <Form.Button type="submit">Order</Form.Button>
      </Form>
    );
  }

  it('is named by the field label, and each card keeps its own name and id', () => {
    render(<ToppingsForm />);
    const [cheese, olives] = screen.getAllByRole('checkbox');

    expect(screen.getByRole('group', { name: 'Toppings' })).toBeInTheDocument();
    expect(cheese).toHaveAccessibleName('Cheese');
    expect(cheese.id).not.toBe(olives.id);
    expect(cheese).toHaveAccessibleDescription('Pick as many as you like.');
  });

  it('submits the checked cards', async () => {
    const onSubmit = vi.fn();
    render(<ToppingsForm onSubmit={onSubmit} />);

    fireEvent.click(screen.getByRole('checkbox', { name: 'Cheese' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Olives' }));
    fireEvent.click(screen.getByRole('button', { name: 'Order' }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    expect(onSubmit.mock.calls[0][0]).toEqual({ toppings: ['cheese', 'olives'] });
  });

  it('validates once the focus leaves the group, and marks every card invalid', async () => {
    render(<ToppingsForm />);
    const group = screen.getByRole('group', { name: 'Toppings' });
    const [cheese, olives] = screen.getAllByRole('checkbox');

    fireEvent.blur(cheese, { relatedTarget: olives });
    await React.act(async () => {});
    expect(group).not.toHaveAttribute('aria-invalid', 'true');

    fireEvent.blur(olives);
    expect(await screen.findByText('Pick a topping.')).toBeInTheDocument();
    for (const card of screen.getAllByRole('checkbox')) {
      expect(card).toHaveAttribute('aria-invalid', 'true');
    }
  });
});
