import { fireEvent, render, screen, userEvent } from '@testing-library/react-native';
import { createRef } from 'react';
import { Text, type TextInputInstance } from 'react-native';

import { Badge } from '../Badge';
import { Button } from '../Button';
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

  it('shows a focus ring until its input loses focus, and still calls onFocus', async () => {
    const onFocus = jest.fn();
    await render(
      <InputGroup onFocus={onFocus} testID="group">
        <InputGroup.Input accessibilityLabel="Search" />
      </InputGroup>,
    );

    const ring = expect.stringContaining('border-ring');

    await fireEvent(screen.getByLabelText('Search'), 'focus');
    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('group')).toHaveProp('className', ring);

    await fireEvent(screen.getByLabelText('Search'), 'blur');
    expect(screen.getByTestId('group')).not.toHaveProp('className', ring);
  });

  it('focuses its first input when an addon is pressed, and still calls onPress', async () => {
    const onPress = jest.fn();
    const minRef = createRef<TextInputInstance>();
    const maxRef = createRef<TextInputInstance>();
    const group = (hasMin: boolean) => (
      <InputGroup>
        <InputGroup.Addon onPress={onPress}>$</InputGroup.Addon>
        {hasMin ? <InputGroup.Input ref={minRef} /> : null}
        <InputGroup.Input ref={maxRef} />
      </InputGroup>
    );
    const { rerender } = await render(group(true));

    // The test renderer's inputs share one `focus` mock: give each its own.
    const focusMin = jest.fn();
    const focusMax = jest.fn();
    Object.assign(minRef.current!, { focus: focusMin });
    Object.assign(maxRef.current!, { focus: focusMax });

    await fireEvent.press(screen.getByText('$'));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(focusMin).toHaveBeenCalledTimes(1);
    expect(focusMax).not.toHaveBeenCalled();

    await rerender(group(false));
    await fireEvent.press(screen.getByText('$'));
    expect(focusMax).toHaveBeenCalledTimes(1);
  });

  it('marks the frame from an input wrapped in another component', async () => {
    const marked = expect.stringMatching(/opacity-64.*border-destructive\/36/);
    const unmarked = expect.not.stringMatching(/border-destructive|opacity-64/);

    const { rerender } = await render(
      <InputGroup testID="group">
        <HandleInput disabled invalid />
      </InputGroup>,
    );
    expect(screen.getByLabelText('Handle')).toBeDisabled();
    expect(screen.getByTestId('group')).toHaveProp('className', marked);

    await rerender(
      <InputGroup testID="group">
        <HandleInput />
      </InputGroup>,
    );
    expect(screen.getByTestId('group')).toHaveProp('className', unmarked);

    await rerender(
      <InputGroup testID="group">
        <HandleInput disabled invalid />
      </InputGroup>,
    );
    expect(screen.getByTestId('group')).toHaveProp('className', marked);

    await rerender(<InputGroup testID="group" />);
    expect(screen.getByTestId('group')).toHaveProp('className', unmarked);
  });

  it('marks the frame invalid while either of two inputs is', async () => {
    const names = (firstInvalid: boolean, lastInvalid: boolean) => (
      <InputGroup testID="group">
        <InputGroup.Input accessibilityLabel="First name" invalid={firstInvalid} />
        <InputGroup.Input accessibilityLabel="Last name" invalid={lastInvalid} />
      </InputGroup>
    );
    const invalidFrame = expect.stringContaining('border-destructive/36');

    const { rerender } = await render(names(true, true));
    expect(screen.getByTestId('group')).toHaveProp('className', invalidFrame);

    await rerender(names(false, true));
    expect(screen.getByTestId('group')).toHaveProp('className', invalidFrame);

    await rerender(names(false, false));
    expect(screen.getByTestId('group')).not.toHaveProp('className', invalidFrame);
  });

  it('divides its inputs, whatever the first one goes through', async () => {
    const names = (props: InputGroupInputProps, hasFirst = true) => (
      <InputGroup>
        {hasFirst ? <InputGroup.Input accessibilityLabel="First name" {...props} /> : null}
        <InputGroup.Input accessibilityLabel="Last name" />
      </InputGroup>
    );
    const divider = expect.stringContaining('border-s');

    const { rerender } = await render(names({}));
    expect(screen.getByLabelText('First name')).not.toHaveProp('className', divider);
    expect(screen.getByLabelText('Last name')).toHaveProp('className', divider);

    await rerender(names({ invalid: true }));
    expect(screen.getByLabelText('First name')).not.toHaveProp('className', divider);
    expect(screen.getByLabelText('Last name')).toHaveProp('className', divider);

    await rerender(names({}, false));
    expect(screen.getByLabelText('Last name')).not.toHaveProp('className', divider);

    await rerender(names({}));
    expect(screen.getByLabelText('First name')).not.toHaveProp('className', divider);
    expect(screen.getByLabelText('Last name')).toHaveProp('className', divider);
  });

  it('places InputGroup.Button after the input', async () => {
    const onPress = jest.fn();
    await render(
      <InputGroup testID="group">
        <InputGroup.Button accessibilityLabel="Clear" onPress={onPress}>
          <Text>×</Text>
        </InputGroup.Button>
        <InputGroup.Input accessibilityLabel="Search" />
      </InputGroup>,
    );

    const button = screen.getByRole('button', { name: 'Clear' });
    expect(screen.getByTestId('group').children[1]).toContainElement(button);

    await userEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('sits closer to the edges at `sm`', async () => {
    await render(
      <InputGroup>
        <InputGroup.Addon testID="addon">$</InputGroup.Addon>
        <InputGroup.Input accessibilityLabel="Amount" size="sm" />
      </InputGroup>,
    );

    expect(screen.getByTestId('addon').props.className).toContain('ps-2.5');
    expect(screen.getByLabelText('Amount').props.className).toContain('ps-1.5');
  });

  it('pulls a badge or a button closer to the edge', async () => {
    await render(
      <InputGroup>
        <InputGroup.Addon testID="button">
          <Button>Go</Button>
        </InputGroup.Addon>
        <InputGroup.Input accessibilityLabel="Name" />
        <InputGroup.Addon align="inline-end" testID="badge">
          <Badge>New</Badge>
        </InputGroup.Addon>
      </InputGroup>,
    );

    expect(screen.getByTestId('button').props.className).toContain('-ms-2');
    expect(screen.getByTestId('badge').props.className).toContain('-me-1.5');
  });
});
