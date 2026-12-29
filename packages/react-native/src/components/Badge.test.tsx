import { render, screen } from '@testing-library/react-native';
import { View } from 'react-native';

import { Badge } from './Badge';
import { Button } from './Button';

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

    expect(screen.getByTestId('default', hidden)).toHaveProp('className', 'opacity-80 size-3');
    expect(screen.getByTestId('custom', hidden)).toHaveProp('className', 'size-4 opacity-100');
  });

  it('draws a larger icon at `lg`', async () => {
    await render(
      <Badge size="lg">
        <Badge.Icon icon={Glyph} testID="icon" />
        New
      </Badge>,
    );

    expect(screen.getByTestId('icon', { includeHiddenElements: true })).toHaveProp(
      'className',
      'opacity-80 size-3.5',
    );
  });

  it('keeps a long label on one line, no wider than its container', async () => {
    await render(<Badge testID="badge">Waiting for the design team to review</Badge>);

    expect(screen.getByText(/^Waiting/)).toHaveProp('numberOfLines', 1);
    expect(screen.getByTestId('badge')).toHaveProp(
      'className',
      expect.stringContaining('max-w-full'),
    );
  });

  it('lets a button center it, and hugs its text elsewhere', async () => {
    await render(
      <>
        <Badge testID="alone">12</Badge>
        <Button>
          Fork
          <Badge testID="in-button">48</Badge>
        </Button>
      </>,
    );

    expect(screen.getByTestId('alone')).toHaveProp(
      'className',
      expect.stringContaining('self-start'),
    );
    expect(screen.getByTestId('in-button')).toHaveProp(
      'className',
      expect.not.stringContaining('self-start'),
    );
  });

  it('keeps interpolated text in one label', async () => {
    const count = 3;
    await render(<Badge>{count} new</Badge>);

    expect(screen.getByText('3 new')).toBeOnTheScreen();
  });
});
