import { fireEvent, render, screen, userEvent } from '@testing-library/react-native';
import { View } from 'react-native';

import { Badge } from './Badge';
import { Button } from './Button';

const Glyph = () => null;

describe('Button', () => {
  it('calls onPress', async () => {
    const onPress = jest.fn();
    await render(<Button onPress={onPress}>Save</Button>);

    await userEvent.press(screen.getByRole('button'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', async () => {
    const onPress = jest.fn();
    await render(
      <Button disabled onPress={onPress}>
        Save
      </Button>,
    );

    await fireEvent.press(screen.getByRole('button'));

    expect(screen.getByRole('button')).toBeDisabled();
    expect(onPress).not.toHaveBeenCalled();
  });

  it('renders icons next to the label', async () => {
    await render(
      <Button>
        <View testID="icon" />
        Add project
      </Button>,
    );

    expect(screen.getByRole('button')).toContainElement(screen.getByTestId('icon'));
    expect(screen.getByText('Add project')).toBeOnTheScreen();
  });

  it('keeps interpolated text in one label', async () => {
    const count = 3;
    await render(
      <Button>
        <View />
        Delete {count} files
      </Button>,
    );

    expect(screen.getByText('Delete 3 files')).toBeOnTheScreen();
  });

  it('trims the icon side unless the consumer sets its own padding', async () => {
    await render(
      <>
        <Button testID="trimmed">
          <View />
          Add
        </Button>
        <Button className="px-6" testID="custom">
          <View />
          Add
        </Button>
      </>,
    );

    expect(screen.getByTestId('trimmed').props.className).toContain('ps-2');
    expect(screen.getByTestId('custom').props.className).not.toContain('ps-2');
  });

  it('names an icon-only button with accessibilityLabel', async () => {
    await render(
      <Button accessibilityLabel="Add project" size="icon">
        <View />
      </Button>,
    );

    expect(screen.getByRole('button', { name: 'Add project' })).toBeOnTheScreen();
  });

  it('keeps a long label on one line', async () => {
    await render(<Button>Subscribe to the weekly report</Button>);

    expect(screen.getByText(/^Subscribe/)).toHaveProp('numberOfLines', 1);
  });

  it('is busy and disabled while loading', async () => {
    const onPress = jest.fn();
    await render(
      <Button loading onPress={onPress}>
        Save
      </Button>,
    );

    await fireEvent.press(screen.getByRole('button'));

    expect(screen.getByRole('button')).toBeBusy();
    expect(screen.getByRole('button')).toBeDisabled();
    expect(onPress).not.toHaveBeenCalled();
  });

  it('hides its content under the spinner while loading', async () => {
    await render(
      <Button loading>
        <Button.Icon icon={Glyph} testID="icon" />
        Save
        <Badge testID="badge">48</Badge>
      </Button>,
    );

    const parentOf = (testID: string) =>
      screen.getByTestId(testID, { includeHiddenElements: true }).parent;

    expect(screen.getByText('Save').props.className).toContain('opacity-0');
    expect(parentOf('icon')?.props.className).toContain('opacity-0');
    expect(parentOf('badge')?.props.className).toContain('opacity-0');
  });

  it('stretches every size to a 44pt touch target', async () => {
    await render(
      <>
        <Button size="sm">Small</Button>
        <Button accessibilityLabel="Add" size="icon">
          +
        </Button>
        <Button hitSlop={0} size="xs">
          Extra small
        </Button>
      </>,
    );

    expect(screen.getByRole('button', { name: 'Small' })).toHaveProp('hitSlop', {
      bottom: 8,
      left: 4,
      right: 4,
      top: 8,
    });
    expect(screen.getByRole('button', { name: 'Add' })).toHaveProp('hitSlop', 6);
    expect(screen.getByRole('button', { name: 'Extra small' })).toHaveProp('hitSlop', 0);
  });
});
