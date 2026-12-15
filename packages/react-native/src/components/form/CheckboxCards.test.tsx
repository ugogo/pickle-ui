import { zodResolver } from '@hookform/resolvers/zod';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import { z } from 'zod/v4';

import { CheckboxCards } from './CheckboxCards';
import { Form } from './Form';

describe('CheckboxCards', () => {
  it('names the group and each card from its text', async () => {
    await render(
      <CheckboxCards accessibilityLabel="Diet">
        <CheckboxCards.Item value="cheese">
          <View testID="icon" />
          Cheese
        </CheckboxCards.Item>
        <CheckboxCards.Item value="eggs">Eggs</CheckboxCards.Item>
      </CheckboxCards>,
    );

    expect(screen.getByLabelText('Diet')).toHaveProp('role', 'group');
    expect(screen.getByRole('checkbox', { name: 'Cheese' })).toBeOnTheScreen();
    expect(screen.getByRole('checkbox', { name: 'Eggs' })).toBeOnTheScreen();
    expect(screen.getByTestId('icon')).toBeOnTheScreen();
  });

  it('checks every card the user presses, and unchecks one pressed again', async () => {
    const onValueChange = jest.fn();
    await render(
      <CheckboxCards defaultValue={['cheese']} onValueChange={onValueChange}>
        <CheckboxCards.Item value="cheese">Cheese</CheckboxCards.Item>
        <CheckboxCards.Item value="eggs">Eggs</CheckboxCards.Item>
      </CheckboxCards>,
    );

    await fireEvent.press(screen.getByText('Eggs'));
    expect(screen.getByRole('checkbox', { name: 'Cheese' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Eggs' })).toBeChecked();
    expect(onValueChange).toHaveBeenLastCalledWith(['cheese', 'eggs']);

    await fireEvent.press(screen.getByText('Cheese'));
    expect(screen.getByRole('checkbox', { name: 'Cheese' })).not.toBeChecked();
    expect(onValueChange).toHaveBeenLastCalledWith(['eggs']);
  });

  it('follows the value prop when controlled', async () => {
    const onValueChange = jest.fn();
    await render(
      <CheckboxCards onValueChange={onValueChange} value={['cheese']}>
        <CheckboxCards.Item value="cheese">Cheese</CheckboxCards.Item>
        <CheckboxCards.Item value="eggs">Eggs</CheckboxCards.Item>
      </CheckboxCards>,
    );

    await fireEvent.press(screen.getByRole('checkbox', { name: 'Eggs' }));

    expect(onValueChange).toHaveBeenCalledWith(['cheese', 'eggs']);
    expect(screen.getByRole('checkbox', { name: 'Eggs' })).not.toBeChecked();
  });

  it('ignores a press on a disabled card or in a disabled group', async () => {
    const onValueChange = jest.fn();
    await render(
      <>
        <CheckboxCards onValueChange={onValueChange}>
          <CheckboxCards.Item disabled value="meat">
            Meat
          </CheckboxCards.Item>
        </CheckboxCards>
        <CheckboxCards disabled onValueChange={onValueChange}>
          <CheckboxCards.Item value="fish">Fish</CheckboxCards.Item>
        </CheckboxCards>
      </>,
    );

    await fireEvent.press(screen.getByRole('checkbox', { name: 'Meat' }));
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Fish' }));

    expect(screen.getByRole('checkbox', { name: 'Meat' })).toBeDisabled();
    expect(screen.getByRole('checkbox', { name: 'Fish' })).toBeDisabled();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('draws the card and its indicator checked, and merges className last', async () => {
    await render(
      <CheckboxCards defaultValue={['pro']}>
        <CheckboxCards.Item className="items-start" value="pro">
          <CheckboxCards.Indicator testID="pro" />
          Pro
        </CheckboxCards.Item>
        <CheckboxCards.Item value="free">
          <CheckboxCards.Indicator testID="free" />
          Free
        </CheckboxCards.Item>
      </CheckboxCards>,
    );
    const pro = screen.getByRole('checkbox', { name: 'Pro' });

    expect(pro).toHaveProp('className', expect.stringContaining('items-start'));
    expect(pro).toHaveProp('className', expect.stringContaining('border-primary'));
    expect(screen.getByTestId('pro')).toHaveProp(
      'className',
      expect.stringContaining('bg-primary'),
    );
    expect(screen.getByTestId('free')).not.toHaveProp(
      'className',
      expect.stringContaining('bg-primary'),
    );
  });

  it('reaches 44pt with hitSlop', async () => {
    await render(
      <CheckboxCards>
        <CheckboxCards.Item value="cheese">Cheese</CheckboxCards.Item>
      </CheckboxCards>,
    );

    expect(screen.getByRole('checkbox', { name: 'Cheese' })).toHaveProp('hitSlop', {
      bottom: 2,
      top: 2,
    });
  });
});

describe('Form.CheckboxCards', () => {
  function AlertsForm({ onSubmit }: { onSubmit: (values: { alerts: string[] }) => void }) {
    const form = useForm({
      defaultValues: { alerts: [] as string[] },
      resolver: zodResolver(z.object({ alerts: z.array(z.string()).min(1, 'Pick an alert.') })),
    });

    return (
      <Form form={form} onSubmit={onSubmit}>
        <Form.Field label="Alerts" name="alerts">
          <Form.CheckboxCards>
            <Form.CheckboxCards.Item value="meals">Meals</Form.CheckboxCards.Item>
            <Form.CheckboxCards.Item value="vet">Vet visits</Form.CheckboxCards.Item>
          </Form.CheckboxCards>
        </Form.Field>
        <Form.Button>Save</Form.Button>
      </Form>
    );
  }

  it('is named by the field label and submits the checked cards', async () => {
    const onSubmit = jest.fn();
    await render(<AlertsForm onSubmit={onSubmit} />);

    expect(screen.getByLabelText('Alerts')).toHaveProp('role', 'group');

    await fireEvent.press(screen.getByRole('checkbox', { name: 'Meals' }));
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Vet visits' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Save' }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    expect(onSubmit.mock.calls[0][0]).toEqual({ alerts: ['meals', 'vet'] });
  });

  it('marks every card invalid from the field error', async () => {
    await render(<AlertsForm onSubmit={jest.fn()} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Save' }));

    expect(await screen.findByText('Pick an alert.')).toBeOnTheScreen();
    for (const card of screen.getAllByRole('checkbox')) {
      expect(card).toHaveProp('className', expect.stringContaining('border-destructive'));
    }
  });
});
