import { render, screen } from '@testing-library/react-native';
import { View } from 'react-native';

import { Badge } from './Badge';

const Glyph = () => null;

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

  it('gives its icon its size, which the classes of the icon replace', async () => {
    await render(
      <Badge>
        <Badge.Icon icon={Glyph} testID="default" />
        <Badge.Icon className="size-4 opacity-100" icon={Glyph} testID="custom" />
        New
      </Badge>,
    );
    const hidden = { includeHiddenElements: true };

    expect(screen.getByTestId('default', hidden)).toHaveProp('className', 'size-3 opacity-80');
    expect(screen.getByTestId('custom', hidden)).toHaveProp('className', 'size-4 opacity-100');
  });

  it('keeps interpolated text in one label', async () => {
    const count = 3;
    await render(<Badge>{count} new</Badge>);

    expect(screen.getByText('3 new')).toBeOnTheScreen();
  });
});
