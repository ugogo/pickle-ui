import { fireEvent, render, screen, userEvent } from '@testing-library/react-native';
import { createRef } from 'react';
import { Text, type TextInputInstance } from 'react-native';

import { Button } from '../Button';
import { InputGroup, type InputGroupInputProps } from './InputGroup';

/** An app's own input, built on `InputGroup.Input`. */
function HandleInput(props: InputGroupInputProps) {
  return <InputGroup.Input accessibilityLabel="Handle" {...props} />;
}

describe('InputGroup', () => {
  it('brings an addon closer to the input on its side', async () => {
    await render(
      <InputGroup>
        <InputGroup.Addon testID="start">$</InputGroup.Addon>
        <InputGroup.Input accessibilityLabel="Amount" />
        <InputGroup.Addon align="inline-end" testID="end">
          USD
        </InputGroup.Addon>
      </InputGroup>,
    );

    expect(screen.getByTestId('start')).toHaveProp('className', expect.stringContaining('-me-1'));
    expect(screen.getByTestId('end')).toHaveProp('className', expect.stringContaining('-ms-1'));
  });

  it('outlines the frame while its input has the focus, not its button', async () => {
    const onFocus = jest.fn();
    await render(
      <InputGroup testID="group">
        <InputGroup.Input accessibilityLabel="Search" onFocus={onFocus} />
        <InputGroup.Button accessibilityLabel="Clear">
          <InputGroup.Text>×</InputGroup.Text>
        </InputGroup.Button>
      </InputGroup>,
    );

    const ring = expect.stringContaining('border-ring');

    await fireEvent(screen.getByLabelText('Search'), 'focus');
    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('group')).toHaveProp('className', ring);

    await fireEvent(screen.getByLabelText('Search'), 'blur');
    expect(screen.getByTestId('group')).not.toHaveProp('className', ring);

    await fireEvent(screen.getByRole('button', { name: 'Clear' }), 'focus');
    expect(screen.getByTestId('group')).not.toHaveProp('className', ring);
  });

  it('frames a textarea, and focuses it from its addon', async () => {
    const ref = createRef<TextInputInstance>();
    await render(
      <InputGroup testID="group">
        <InputGroup.Textarea accessibilityLabel="Message" invalid ref={ref} />
        <InputGroup.Addon align="block-end">Markdown</InputGroup.Addon>
      </InputGroup>,
    );
    const focus = jest.fn();
    Object.assign(ref.current!, { focus });

    expect(screen.getByLabelText('Message')).not.toHaveProp(
      'className',
      expect.stringMatching(/border/),
    );
    expect(screen.getByTestId('group')).toHaveProp(
      'className',
      expect.stringContaining('border-destructive/36'),
    );

    await fireEvent.press(screen.getByText('Markdown'));
    expect(focus).toHaveBeenCalledTimes(1);

    await fireEvent(screen.getByLabelText('Message'), 'focus');
    expect(screen.getByTestId('group')).toHaveProp(
      'className',
      expect.stringContaining('outline-2'),
    );
  });

  it('fades a disabled button once, with the frame', async () => {
    const group = (disabled: boolean) => (
      <InputGroup>
        <InputGroup.Input accessibilityLabel="Search" disabled={disabled} />
        <InputGroup.Button accessibilityLabel="Clear" disabled>
          <InputGroup.Text>×</InputGroup.Text>
        </InputGroup.Button>
        <InputGroup.Addon align="block-end">
          <Button disabled>Send</Button>
        </InputGroup.Addon>
      </InputGroup>
    );

    const { rerender } = await render(group(false));

    for (const button of screen.getAllByRole('button')) {
      expect(button).toHaveProp('className', expect.stringContaining('disabled:opacity-disabled'));
    }

    await rerender(group(true));

    for (const button of screen.getAllByRole('button')) {
      expect(button).toHaveProp('className', expect.stringContaining('disabled:opacity-100'));
      expect(button).toHaveProp(
        'className',
        expect.not.stringContaining('disabled:opacity-disabled'),
      );
    }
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
    const marked = expect.stringMatching(/opacity-disabled.*border-destructive\/36/);
    const unmarked = expect.not.stringMatching(/border-destructive|opacity-disabled/);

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

  it('wraps the frame only around a block addon, and cuts long text to one line', async () => {
    const group = (align: 'block-start' | 'inline-start') => (
      <InputGroup testID="group">
        <InputGroup.Addon align={align}>Website</InputGroup.Addon>
        <InputGroup.Input accessibilityLabel="Website" />
      </InputGroup>
    );

    const { rerender } = await render(group('inline-start'));
    expect(screen.getByText('Website')).toHaveProp('numberOfLines', 1);
    expect(screen.getByTestId('group')).not.toHaveProp(
      'className',
      expect.stringContaining('flex-wrap'),
    );

    await rerender(group('block-start'));
    expect(screen.getByTestId('group')).toHaveProp(
      'className',
      expect.stringContaining('flex-wrap'),
    );
  });

  it('presses InputGroup.Button without focusing the input', async () => {
    const onFocus = jest.fn();
    const onPress = jest.fn();
    const ref = createRef<TextInputInstance>();
    await render(
      <InputGroup>
        <InputGroup.Input accessibilityLabel="Search" ref={ref} />
        <InputGroup.Button accessibilityLabel="Clear" onPress={onPress}>
          <Text>×</Text>
        </InputGroup.Button>
      </InputGroup>,
    );
    Object.assign(ref.current!, { focus: onFocus });

    await userEvent.press(screen.getByRole('button', { name: 'Clear' }));

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onFocus).not.toHaveBeenCalled();
  });
});
