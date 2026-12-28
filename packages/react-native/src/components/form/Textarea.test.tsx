import { render, screen } from '@testing-library/react-native';

import { Textarea } from './Textarea';

describe('Textarea', () => {
  it('renders a multi-line field', async () => {
    await render(<Textarea accessibilityLabel="Message" defaultValue="Hello" />);

    const field = screen.getByLabelText('Message');
    expect(field).toHaveProp('multiline', true);
    expect(field).toHaveDisplayValue('Hello');
  });

  it('marks the control from the disabled and invalid props', async () => {
    await render(<Textarea accessibilityLabel="Message" disabled invalid />);

    expect(screen.getByLabelText('Message')).toHaveProp(
      'className',
      expect.stringMatching(/opacity-disabled.*border-destructive\/36/),
    );
  });
});
