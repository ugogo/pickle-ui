import { render, screen } from '@testing-library/react-native';
import { View } from 'react-native';

import { Badge } from '../Badge';
import { Button } from '../Button';

// The colors the classes resolve to are checked in `src/fonts.test.tsx`, on the compiled stylesheet.
const Glyph = () => <View testID="glyph" />;

it('takes the size of its parent, and its own classes win', async () => {
  await render(
    <>
      <Button size="xs">
        <Button.Icon icon={Glyph} testID="button" />
        Add
      </Button>
      <Badge>
        <Badge.Icon className="size-4 opacity-100" icon={Glyph} testID="badge" />
        New
      </Badge>
    </>,
  );

  const hidden = { includeHiddenElements: true };

  expect(screen.getByTestId('button', hidden)).toHaveProp(
    'className',
    '-mx-0.5 opacity-80 size-3.5',
  );
  expect(screen.getByTestId('badge', hidden)).toHaveProp('className', 'size-4 opacity-100');
});
