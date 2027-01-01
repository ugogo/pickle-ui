import { render, screen } from '@testing-library/react-native';

import { CheckboxCards } from '../form/checkbox-cards';
import { InputGroup } from '../form/input-group';
import { RadioCards } from '../form/radio-cards';

it('keeps interpolated text in one label in the option cards and addons', async () => {
  const count = 3;
  await render(
    <>
      <RadioCards>
        <RadioCards.Item value="seats">{count} seats</RadioCards.Item>
      </RadioCards>
      <CheckboxCards>
        <CheckboxCards.Item value="days">
          <CheckboxCards.Indicator />
          Every {count} days
        </CheckboxCards.Item>
      </CheckboxCards>
      <InputGroup>
        <InputGroup.Addon>{count} of 5</InputGroup.Addon>
        <InputGroup.Input accessibilityLabel="Name" />
      </InputGroup>
    </>,
  );

  expect(screen.getByText('3 seats')).toBeOnTheScreen();
  expect(screen.getByText('Every 3 days')).toBeOnTheScreen();
  expect(screen.getByText('3 of 5')).toBeOnTheScreen();
});
