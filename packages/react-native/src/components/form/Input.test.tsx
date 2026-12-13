import { fireEvent, render, screen } from '@testing-library/react-native';

import { Input } from './Input';

describe('Input', () => {
  it('renders a text field named by its accessibility label', async () => {
    await render(<Input accessibilityLabel="Email" />);

    expect(screen.getByLabelText('Email')).toBeOnTheScreen();
  });

  it.each([
    ['sm', 'h-7'],
    ['md', 'h-8'],
    ['lg', 'h-9'],
  ] as const)('matches the Button height at size %s', async (size, height) => {
    await render(<Input accessibilityLabel="Email" size={size} />);

    expect(screen.getByLabelText('Email')).toHaveProp('className', expect.stringContaining(height));
  });

  it('stops editing when disabled', async () => {
    await render(<Input accessibilityLabel="Email" disabled />);

    expect(screen.getByLabelText('Email')).toHaveProp('editable', false);
    expect(screen.getByLabelText('Email')).toBeDisabled();
  });

  it('calls onFocus', async () => {
    const onFocus = jest.fn();
    await render(<Input accessibilityLabel="Email" onFocus={onFocus} />);

    await fireEvent(screen.getByLabelText('Email'), 'focus');

    expect(onFocus).toHaveBeenCalledTimes(1);
  });

  it('marks the control from the disabled and invalid props', async () => {
    await render(<Input accessibilityLabel="Email" disabled invalid />);

    expect(screen.getByLabelText('Email')).toHaveProp(
      'className',
      expect.stringMatching(/opacity-64.*border-destructive\/36/),
    );
  });

  it('renders the bare field when unstyled', async () => {
    await render(<Input accessibilityLabel="Search" className="x" unstyled />);

    expect(screen.getByLabelText('Search')).toHaveProp(
      'className',
      expect.stringMatching(/h-8.*x$/),
    );
  });
});
