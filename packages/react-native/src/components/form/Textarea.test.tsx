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

  it('shows a focus ring while focused and still calls onFocus', async () => {
    const onFocus = jest.fn();
    await render(<Textarea accessibilityLabel="Message" onFocus={onFocus} />);

    const control = () => screen.getByLabelText('Message').parent;
    expect(control()).not.toHaveProp('className', expect.stringContaining('border-ring'));

    await fireEvent(screen.getByLabelText('Message'), 'focus');

    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(control()).toHaveProp('className', expect.stringContaining('border-ring'));
  });

  it('marks the control from the invalid and disabled props', async () => {
    await render(<Textarea accessibilityLabel="Message" disabled invalid />);

    expect(screen.getByLabelText('Message')).toBeDisabled();
    expect(screen.getByLabelText('Message').parent).toHaveProp(
      'className',
      expect.stringMatching(/border-destructive\/36.*opacity-64/),
    );
  });
});
