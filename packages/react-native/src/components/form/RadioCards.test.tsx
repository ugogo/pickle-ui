import { zodResolver } from '@hookform/resolvers/zod';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { z } from 'zod/v4';

import { Form } from './Form';
import { RadioCards } from './RadioCards';

describe('RadioCards', () => {
  it('wraps the text of a fragment in the label', async () => {
    await render(
      <RadioCards>
        <RadioCards.Item value="pro">
          <>
            Pro, {2} seats
            <View testID="badge" />
          </>
        </RadioCards.Item>
      </RadioCards>,
    );

    expect(screen.getByText('Pro, 2 seats')).toHaveProp(
      'className',
      expect.stringContaining('text-sm'),
    );
  });

  it('names the group and each card from its text, and holds an icon on the first line', async () => {
    await render(
      <RadioCards accessibilityLabel="Species">
        <RadioCards.Item value="cat">
          <View testID="icon" />
          Cat
        </RadioCards.Item>
        <RadioCards.Item value="dog">Dog</RadioCards.Item>
      </RadioCards>,
    );

    expect(screen.getByLabelText('Species')).toHaveProp('role', 'radiogroup');
    expect(screen.getByRole('radio', { name: 'Cat' })).toBeOnTheScreen();
    expect(screen.getByRole('radio', { name: 'Dog' })).toBeOnTheScreen();
    expect(screen.getByTestId('icon').parent).toHaveProp(
      'className',
      expect.stringContaining('min-h-5'),
    );
    expect(screen.getByText('Cat')).toHaveProp('className', expect.stringContaining('text-sm'));
  });

  it('checks the card the user presses and unchecks the others', async () => {
    const onPress = jest.fn();
    const onValueChange = jest.fn();
    await render(
      <RadioCards defaultValue="cat" onValueChange={(value: 'cat' | 'dog') => onValueChange(value)}>
        <RadioCards.Item value="cat">Cat</RadioCards.Item>
        <RadioCards.Item onPress={onPress} value="dog">
          Dog
        </RadioCards.Item>
      </RadioCards>,
    );

    await fireEvent.press(screen.getByText('Dog'));

    expect(screen.getByRole('radio', { name: 'Dog' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Cat' })).not.toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith('dog');
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ignores a press on a disabled card or in a disabled group', async () => {
    const onValueChange = jest.fn();
    await render(
      <>
        <RadioCards onValueChange={onValueChange}>
          <RadioCards.Item disabled value="fish">
            Fish
          </RadioCards.Item>
        </RadioCards>
        <RadioCards disabled onValueChange={onValueChange}>
          <RadioCards.Item value="bird">Bird</RadioCards.Item>
        </RadioCards>
      </>,
    );

    await fireEvent.press(screen.getByRole('radio', { name: 'Fish' }));
    await fireEvent.press(screen.getByRole('radio', { name: 'Bird' }));

    expect(screen.getByRole('radio', { name: 'Fish' })).toBeDisabled();
    expect(screen.getByRole('radio', { name: 'Bird' })).toBeDisabled();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('shows the checked layer and the dot of the checked card only', async () => {
    await render(
      <RadioCards defaultValue="pro">
        <RadioCards.Item className="basis-1/2" value="pro">
          <RadioCards.Indicator testID="pro" />
          Pro
        </RadioCards.Item>
        <RadioCards.Item value="free">
          <RadioCards.Indicator testID="free" />
          Free
        </RadioCards.Item>
      </RadioCards>,
    );
    const opacities = screen
      .getAllByTestId('option-card-checked')
      .map((view) => StyleSheet.flatten(view.props.style).opacity);

    expect(screen.getByRole('radio', { name: 'Pro' })).toHaveProp(
      'className',
      expect.stringContaining('basis-1/2'),
    );
    expect(opacities).toEqual([1, 0]);
    expect(screen.getByTestId('pro')).toHaveProp(
      'className',
      expect.stringContaining('border-primary'),
    );
    expect(screen.getByTestId('free')).not.toHaveProp(
      'className',
      expect.stringContaining('border-primary'),
    );
  });

  it('reaches 44pt with hitSlop', async () => {
    await render(
      <RadioCards>
        <RadioCards.Item value="cat">Cat</RadioCards.Item>
      </RadioCards>,
    );

    expect(screen.getByRole('radio', { name: 'Cat' })).toHaveProp('hitSlop', {
      bottom: 2,
      top: 2,
    });
  });
});

describe('Form.RadioCards', () => {
  function PlanForm({ onSubmit }: { onSubmit: (values: { plan: string }) => void }) {
    const form = useForm({
      defaultValues: { plan: '' },
      resolver: zodResolver(z.object({ plan: z.string().min(1, 'Pick a plan.') })),
    });

    return (
      <Form form={form} onSubmit={onSubmit}>
        <Form.Field label="Plan" name="plan">
          <Form.RadioCards>
            <Form.RadioCards.Item value="solo">Solo</Form.RadioCards.Item>
            <Form.RadioCards.Item value="family">Family</Form.RadioCards.Item>
          </Form.RadioCards>
        </Form.Field>
        <Form.Button>Continue</Form.Button>
      </Form>
    );
  }

  it('is named by the field label and submits the checked card', async () => {
    const onSubmit = jest.fn();
    await render(<PlanForm onSubmit={onSubmit} />);

    expect(screen.getByLabelText('Plan')).toHaveProp('role', 'radiogroup');

    await fireEvent.press(screen.getByRole('radio', { name: 'Family' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Continue' }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    expect(onSubmit.mock.calls[0][0]).toEqual({ plan: 'family' });
  });

  it('marks every card invalid from the field error', async () => {
    await render(<PlanForm onSubmit={jest.fn()} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Continue' }));

    expect(await screen.findByText('Pick a plan.')).toBeOnTheScreen();
    for (const card of screen.getAllByRole('radio')) {
      expect(card).toHaveProp('className', expect.stringContaining('border-destructive'));
    }
  });
});
