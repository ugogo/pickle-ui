import { render, screen } from '@testing-library/react-native';
import { useResolveClassNames } from 'uniwind';

import { Spinner } from './spinner';

// No stylesheet is compiled here. A width is a number on native, and a string in a browser.
jest.mock('uniwind', () => ({ useResolveClassNames: jest.fn(() => ({})) }));

describe('Spinner', () => {
  it('announces that something is loading', async () => {
    await render(<Spinner />);

    expect(screen.getByRole('progressbar', { name: 'Loading' })).toBeOnTheScreen();
  });

  it('accepts a custom accessible name', async () => {
    await render(<Spinner accessibilityLabel="Saving" />);

    expect(screen.getByRole('progressbar', { name: 'Saving' })).toBeOnTheScreen();
  });

  it.each([48, '48px'])('draws a stroke that follows a width of %p', async (width) => {
    jest.mocked(useResolveClassNames).mockReturnValue({ width });
    await render(<Spinner testID="spinner" />);

    expect(screen.getByTestId('spinner').children[0]).toHaveStyle({ borderWidth: 4 });
  });

  it('is decorative when aria-hidden', async () => {
    await render(<Spinner aria-hidden testID="spinner" />);

    expect(screen.queryByRole('progressbar')).toBeNull();
    expect(screen.getByTestId('spinner', { includeHiddenElements: true })).not.toHaveProp(
      'accessibilityLabel',
    );
  });
});
