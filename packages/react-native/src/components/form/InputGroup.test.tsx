import { fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { InputGroup, type InputGroupInputProps } from './InputGroup';

/** An app's own input, built on `InputGroup.Input`. */
function HandleInput(props: InputGroupInputProps) {
  return <InputGroup.Input accessibilityLabel="Handle" {...props} />;
}

describe('InputGroup', () => {
  it('places addons by align, whatever their order in the code', async () => {
    await render(
      <InputGroup testID="group">
        <InputGroup.Addon align="inline-end">
          <Text>.dev</Text>
        </InputGroup.Addon>
        <InputGroup.Input accessibilityLabel="Subdomain" />
        <InputGroup.Addon>
          <Text>https://</Text>
        </InputGroup.Addon>
      </InputGroup>,
    );

    const texts = screen
      .getByTestId('group')
      .children.map((child) =>
        typeof child === 'string'
          ? child
          : (child.props.accessibilityLabel ??
            child.children.map((c) => (typeof c === 'string' ? c : c.props.children)).join('')),
      );
    expect(texts).toEqual(['https://', 'Subdomain', '.dev']);
  });

  it('pads the input on the sides that have an addon', async () => {
    await render(
      <InputGroup>
        <InputGroup.Addon>$</InputGroup.Addon>
        <InputGroup.Input accessibilityLabel="Amount" />
      </InputGroup>,
    );

    expect(screen.getByLabelText('Amount')).toHaveProp(
      'className',
      expect.stringContaining('ps-2'),
    );
    expect(screen.getByLabelText('Amount')).not.toHaveProp(
      'className',
      expect.stringContaining('pe-2'),
    );
  });

  it('frames the group while its input has focus', async () => {
    await render(
      <InputGroup testID="group">
        <InputGroup.Input accessibilityLabel="Search" />
      </InputGroup>,
    );

    await fireEvent(screen.getByLabelText('Search'), 'focus');

    expect(screen.getByTestId('group')).toHaveProp(
      'className',
      expect.stringContaining('border-ring'),
    );
  });

  it('marks the frame from the input’s invalid and disabled props', async () => {
    await render(
      <InputGroup testID="group">
        <InputGroup.Input accessibilityLabel="Email" disabled invalid />
      </InputGroup>,
    );

    expect(screen.getByTestId('group')).toHaveProp(
      'className',
      expect.stringMatching(/border-destructive\/36.*opacity-64/),
    );
    expect(screen.getByLabelText('Email')).toBeDisabled();
  });

  it('frames the group from an input wrapped in another component', async () => {
    const onBlur = jest.fn();

    const { rerender } = await render(
      <InputGroup testID="group">
        <HandleInput onBlur={onBlur} />
      </InputGroup>,
    );

    const group = () => screen.getByTestId('group');

    await fireEvent(screen.getByLabelText('Handle'), 'focus');
    expect(group()).toHaveProp('className', expect.stringContaining('border-ring'));

    await fireEvent(screen.getByLabelText('Handle'), 'blur');
    expect(onBlur).toHaveBeenCalledTimes(1);
    expect(group()).not.toHaveProp('className', expect.stringContaining('border-ring'));

    await rerender(
      <InputGroup testID="group">
        <HandleInput disabled invalid />
      </InputGroup>,
    );

    expect(group()).toHaveProp(
      'className',
      expect.stringMatching(/border-destructive\/36.*opacity-64/),
    );

    await rerender(<InputGroup testID="group" />);
    expect(group()).not.toHaveProp('className', expect.stringContaining('opacity-64'));
  });

  it('frames the group as invalid while any of its inputs is', async () => {
    const { rerender } = await render(
      <InputGroup testID="group">
        <InputGroup.Input accessibilityLabel="First name" invalid />
        <InputGroup.Input accessibilityLabel="Last name" />
      </InputGroup>,
    );

    const invalidFrame = expect.stringContaining('border-destructive/36');

    expect(screen.getByTestId('group')).toHaveProp('className', invalidFrame);

    await rerender(
      <InputGroup testID="group">
        <InputGroup.Input accessibilityLabel="First name" />
        <InputGroup.Input accessibilityLabel="Last name" />
      </InputGroup>,
    );

    expect(screen.getByTestId('group')).not.toHaveProp('className', invalidFrame);
  });

  it('renders InputGroup.Button as a ghost button after the input', async () => {
    const onPress = jest.fn();
    await render(
      <InputGroup>
        <InputGroup.Button accessibilityLabel="Clear" onPress={onPress}>
          <Text>×</Text>
        </InputGroup.Button>
        <InputGroup.Input accessibilityLabel="Search" />
      </InputGroup>,
    );

    await fireEvent.press(screen.getByRole('button', { name: 'Clear' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
