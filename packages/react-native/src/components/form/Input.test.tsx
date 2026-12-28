import { render, screen } from '@testing-library/react-native';

import { Button } from '../Button';
import { Input } from './Input';

describe('Input', () => {
  it.each(['sm', 'md', 'lg'] as const)('matches the Button height at size %s', async (size) => {
    await render(
      <>
        <Input accessibilityLabel="Email" size={size} />
        <Button size={size}>Submit</Button>
      </>,
    );
    const [height] = screen.getByRole('button').props.className.match(/\bh-\S+/);

    expect(screen.getByLabelText('Email')).toHaveProp('className', expect.stringContaining(height));
  });

  it('stops editing when disabled', async () => {
    await render(<Input accessibilityLabel="Email" disabled />);

    expect(screen.getByLabelText('Email')).toHaveProp('editable', false);
    expect(screen.getByLabelText('Email')).toBeDisabled();
  });

  it('marks the control from the disabled and invalid props', async () => {
    await render(<Input accessibilityLabel="Email" disabled invalid />);

    expect(screen.getByLabelText('Email')).toHaveProp(
      'className',
      expect.stringMatching(/opacity-disabled.*border-destructive\/36/),
    );
  });

  it('renders the bare field when unstyled', async () => {
    await render(<Input accessibilityLabel="Search" className="x" unstyled />);

    expect(screen.getByLabelText('Search')).toHaveProp(
      'className',
      expect.not.stringMatching(/border|focus:/),
    );
  });
});
