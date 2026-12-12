import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { Platform, StyleSheet } from 'react-native';

import { Checkbox } from './Checkbox';

/** The fill's opacity and how far the check's clip is slid out. */
function fillAndCheck() {
  const fill = StyleSheet.flatten(screen.getByTestId('checkbox-fill').props.style);
  const check = StyleSheet.flatten(screen.getByTestId('checkbox-check').props.style);
  return { opacity: fill.opacity, x: (check.transform as { translateX: number }[])[0].translateX };
}

describe('Checkbox', () => {
  afterEach(() => jest.useRealTimers());

  it('renders unchecked by default', async () => {
    await render(<Checkbox accessibilityLabel="Accept" />);

    expect(screen.getByRole('checkbox', { name: 'Accept' })).not.toBeChecked();
  });

  it('toggles on press', async () => {
    await render(<Checkbox accessibilityLabel="Accept" />);
    const checkbox = screen.getByRole('checkbox', { name: 'Accept' });

    await fireEvent.press(checkbox);
    expect(checkbox).toBeChecked();

    await fireEvent.press(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it('is named by its label, which toggles it', async () => {
    const onCheckedChange = jest.fn();
    await render(<Checkbox label="Accept terms" onCheckedChange={onCheckedChange} />);

    await fireEvent.press(screen.getByText('Accept terms'));

    expect(screen.getByRole('checkbox', { name: 'Accept terms' })).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it('follows the checked prop when controlled', async () => {
    const onCheckedChange = jest.fn();
    await render(
      <Checkbox accessibilityLabel="Accept" checked={false} onCheckedChange={onCheckedChange} />,
    );

    await fireEvent.press(screen.getByRole('checkbox'));

    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });

  it('reports the mixed state when indeterminate', async () => {
    await render(<Checkbox accessibilityLabel="Partial" indeterminate />);

    expect(screen.getByRole('checkbox', { name: 'Partial' })).toBePartiallyChecked();
  });

  it('mutes the label of a disabled checkbox, like a disabled radio', async () => {
    await render(<Checkbox disabled label="Accept terms" />);

    expect(screen.getByText('Accept terms')).toHaveProp(
      'className',
      expect.stringContaining('text-muted-foreground'),
    );
  });

  it('is disabled and ignores presses', async () => {
    await render(<Checkbox accessibilityLabel="Accept" disabled />);
    const checkbox = screen.getByRole('checkbox', { name: 'Accept' });

    await fireEvent.press(checkbox);

    expect(checkbox).toBeDisabled();
    expect(checkbox).not.toBeChecked();
  });

  it('reaches a 44pt touch target', async () => {
    await render(
      <>
        <Checkbox accessibilityLabel="Box" />
        <Checkbox label="Row" size="sm" />
      </>,
    );

    expect(screen.getByRole('checkbox', { name: 'Box' })).toHaveProp('hitSlop', 13);
    expect(screen.getByRole('checkbox', { name: 'Row' })).toHaveProp('hitSlop', {
      bottom: 15,
      top: 15,
    });
  });

  it('shows an initial value without animating it', async () => {
    await render(<Checkbox accessibilityLabel="Accept" defaultChecked />);

    expect(fillAndCheck()).toEqual({ opacity: 1, x: 0 });
  });

  it('fades the fill, then hides the check so it draws again next time', async () => {
    jest.useFakeTimers();
    // The JS driver, so the animated values show up in the rendered styles.
    jest.replaceProperty(Platform, 'OS', 'web');
    await render(<Checkbox accessibilityLabel="Accept" />);
    const checkbox = screen.getByRole('checkbox');

    await fireEvent.press(checkbox);
    await act(() => jest.runAllTimers());
    expect(fillAndCheck()).toEqual({ opacity: 1, x: 0 });

    await fireEvent.press(checkbox);
    await act(() => jest.runAllTimers());
    expect(fillAndCheck()).toEqual({ opacity: 0, x: -12 });
  });
});
