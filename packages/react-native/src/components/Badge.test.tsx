import { render, screen } from '@testing-library/react-native';
import { View } from 'react-native';

import { Badge } from './Badge';

describe('Badge', () => {
  it("renders icons next to the label, in the variant's color", async () => {
    await render(
      <Badge size="lg" testID="badge" variant="warning">
        <View testID="icon" />
        Pending
      </Badge>,
    );

    expect(screen.getByTestId('badge')).toContainElement(screen.getByTestId('icon'));
    expect(screen.getByText('Pending')).toHaveProp(
      'className',
      expect.stringContaining('text-warning-subtle-foreground'),
    );
  });

  it('keeps interpolated text in one label', async () => {
    const count = 3;
    await render(<Badge>{count} new</Badge>);

    expect(screen.getByText('3 new')).toBeOnTheScreen();
  });
});
