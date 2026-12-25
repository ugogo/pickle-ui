import { render, screen } from '@testing-library/react-native';
import { View } from 'react-native';

import { Badge } from './Badge';

describe('Badge', () => {
  it('renders icons next to the label', async () => {
    await render(
      <Badge size="lg" testID="badge" variant="warning">
        <View testID="icon" />
        Pending
      </Badge>,
    );

    expect(screen.getByTestId('badge')).toContainElement(screen.getByTestId('icon'));
    expect(screen.getByText('Pending')).toBeOnTheScreen();
  });
});
