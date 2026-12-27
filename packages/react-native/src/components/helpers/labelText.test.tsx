import { render, screen } from '@testing-library/react-native';
import { View } from 'react-native';

import { Badge } from '../Badge';
import { Button } from '../Button';
import { CheckboxCards } from '../form/CheckboxCards';
import { InputGroup } from '../form/InputGroup';
import { RadioCards } from '../form/RadioCards';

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

it('dims the icons of buttons, badges and addons, and leaves other children whole', async () => {
  const Icon = (props: { color: string; testID: string }) => <View testID={props.testID} />;

  await render(
    <>
      <Button>
        <Icon color="red" testID="button" />
        Add
      </Button>
      <Badge>
        <Icon color="red" testID="badge" />
        New
      </Badge>
      <InputGroup>
        <InputGroup.Addon>
          <Icon color="red" testID="addon" />
        </InputGroup.Addon>
        <InputGroup.Input accessibilityLabel="Search" />
      </InputGroup>
      <Button testID="host">
        Inbox
        <View className="absolute inset-e-1 top-1" testID="dot" />
      </Button>
    </>,
  );

  const dimmed = expect.stringContaining('opacity-80');

  for (const name of ['button', 'badge', 'addon']) {
    expect(screen.getByTestId(name).parent).toHaveProp('className', dimmed);
  }

  expect(screen.getByTestId('dot').parent).toBe(screen.getByTestId('host'));
});
