import { fireEvent, render, screen } from '@testing-library/react-native';

import { Textarea } from './Textarea';

describe('Textarea', () => {
  it('renders a multi-line field', async () => {
    await render(<Textarea accessibilityLabel="Message" defaultValue="Hello" />);

    const field = screen.getByLabelText('Message');
    expect(field).toHaveProp('multiline', true);
    expect(field).toHaveDisplayValue('Hello');
  });

  it('styles the control with className and the field with classNames.textarea', async () => {
    await render(
      <Textarea
        accessibilityLabel="Message"
        className="control-x"
        classNames={{ textarea: 'textarea-x' }}
      />,
    );

    const field = screen.getByLabelText('Message');
    expect(field).toHaveProp('className', expect.stringContaining('textarea-x'));
    expect(field.parent).toHaveProp('className', expect.stringContaining('control-x'));
  });

  it('shows a focus ring until it loses focus', async () => {
    await render(<Textarea accessibilityLabel="Message" />);

    const field = screen.getByLabelText('Message');
    const ring = expect.stringContaining('border-ring');
    expect(field.parent).not.toHaveProp('className', ring);

    await fireEvent(field, 'focus');
    expect(field.parent).toHaveProp('className', ring);

    await fireEvent(field, 'blur');
    expect(field.parent).not.toHaveProp('className', ring);
  });

  it('marks the control from the disabled and invalid props', async () => {
    await render(<Textarea accessibilityLabel="Message" disabled invalid />);

    expect(screen.getByLabelText('Message').parent).toHaveProp(
      'className',
      expect.stringMatching(/border-destructive\/36.*opacity-64/),
    );
  });
});
