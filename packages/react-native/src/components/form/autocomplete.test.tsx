import { act, fireEvent, render, screen, userEvent, waitFor } from '@testing-library/react-native';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { AccessibilityInfo, Keyboard, type KeyboardEvent, Text } from 'react-native';

import { PortalHost } from '../portal-host';
import { Autocomplete, type AutocompleteProps } from './autocomplete';
import { Form } from './form';

const FRUITS = ['Apple', 'Banana', 'Crème'];

const nativeMethods = jest.requireActual<{ default: { measureInWindow: jest.Mock } }>(
  require.resolve('@react-native/jest-preset/jest/MockNativeMethods', {
    paths: [require.resolve('jest-expo')],
  }),
);

const input = () => screen.getByLabelText('Fruit');
const options = () =>
  screen
    .queryAllByRole('button')
    .map((option) => (option.children[0] as typeof option)?.children?.[0]);

/** Lets the popup take presses, once it has something to show. */
async function pick(name: string) {
  const option = await screen.findByRole('button', { name });
  let element: null | typeof option = option;
  while (element && !element.props.onLayout) element = element.parent;

  await fireEvent(element!, 'layout', { nativeEvent: { layout: { height: 100 } } });
  await userEvent.press(option);
}

async function renderFruits(props: Partial<AutocompleteProps<string>> = {}) {
  await render(
    <>
      <Autocomplete items={FRUITS} {...props}>
        <Autocomplete.Input accessibilityLabel="Fruit" />
        <Autocomplete.Content testID="popup">
          <Autocomplete.Empty>No suggestion.</Autocomplete.Empty>
          <Autocomplete.List>{renderItem}</Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete>
      <PortalHost />
    </>,
  );
}

function renderItem(fruit: string) {
  return (
    <Autocomplete.Item key={fruit} value={fruit}>
      {fruit}
    </Autocomplete.Item>
  );
}

/** The popup shows once it knows where its input is: the layout a device would report. */
beforeEach(() => {
  nativeMethods.default.measureInWindow.mockImplementation(
    (callback: (x: number, y: number, width: number, height: number) => void) =>
      callback(0, 0, 300, 600),
  );
});

describe('Autocomplete', () => {
  it('opens on a press, not when code focuses it', async () => {
    await renderFruits();

    await fireEvent(input(), 'focus');
    expect(options()).toEqual([]);

    await fireEvent.press(input());
    await waitFor(() => expect(options()).toEqual(FRUITS));
    expect(input()).toBeExpanded();
  });

  it('suggests what matches the text, whatever its case and accents', async () => {
    await renderFruits();

    await fireEvent.changeText(input(), 'CREME');
    await waitFor(() => expect(options()).toEqual(['Crème']));
  });

  it('keeps text that matches no item as the value', async () => {
    const onValueChange = jest.fn();
    await renderFruits({ onValueChange });

    await fireEvent.changeText(input(), 'Papaya');
    expect(await screen.findByText('No suggestion.')).toBeOnTheScreen();

    await fireEvent(input(), 'blur');

    expect(screen.queryByText('No suggestion.')).toBeNull();
    expect(input()).toHaveDisplayValue('Papaya');
    expect(onValueChange.mock.calls).toEqual([['Papaya']]);
  });

  it('fills the input with the picked item and closes', async () => {
    const onOpenChange = jest.fn();
    await render(
      <>
        <Autocomplete items={[{ label: 'Banana', value: 1 }]} onOpenChange={onOpenChange}>
          <Autocomplete.Input accessibilityLabel="Fruit" />
          <Autocomplete.Content>
            <Autocomplete.List>
              {(fruit: { label: string; value: number }) => (
                <Autocomplete.Item key={fruit.value} value={fruit}>
                  {fruit.label}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete>
        <PortalHost />
      </>,
    );

    await fireEvent.changeText(input(), 'ba');
    await pick('Banana');

    expect(input()).toHaveDisplayValue('Banana');
    expect(options()).toEqual([]);
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  });

  it('shows every item without a filter, and lets the app offer the typed text', async () => {
    const onCreate = jest.fn();

    function Creatable() {
      const [text, setText] = useState('');

      return (
        <Autocomplete filter={null} items={['Apple', text]} onValueChange={setText} value={text}>
          <Autocomplete.Input accessibilityLabel="Fruit" />
          <Autocomplete.Content>
            <Autocomplete.List>
              {(fruit: string) => (
                <Autocomplete.Item
                  key={fruit}
                  onPress={() => fruit === text && onCreate(fruit)}
                  value={fruit}
                >
                  {fruit === text ? `Create ${fruit}` : fruit}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete>
      );
    }

    await render(
      <>
        <Creatable />
        <PortalHost />
      </>,
    );

    await fireEvent.changeText(input(), 'Papaya');
    await waitFor(() => expect(options()).toEqual(['Apple', 'Create Papaya']));
    await pick('Create Papaya');

    expect(onCreate.mock.calls).toEqual([['Papaya']]);
    expect(input()).toHaveDisplayValue('Papaya');
  });

  it('suggests grouped items under their label', async () => {
    await render(
      <>
        <Autocomplete
          items={[
            { items: FRUITS, value: 'Fruits' },
            { items: ['Carrot'], value: 'Vegetables' },
          ]}
        >
          <Autocomplete.Input accessibilityLabel="Fruit" />
          <Autocomplete.Content>
            <Autocomplete.List>
              {(group: { items: string[]; value: string }) => (
                <Autocomplete.Group items={group.items} key={group.value}>
                  <Autocomplete.GroupLabel>{group.value}</Autocomplete.GroupLabel>
                  <Autocomplete.Collection>{renderItem}</Autocomplete.Collection>
                </Autocomplete.Group>
              )}
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete>
        <PortalHost />
      </>,
    );

    await fireEvent.changeText(input(), 'car');
    await waitFor(() => expect(options()).toEqual(['Carrot']));

    expect(screen.getByText('Vegetables')).toBeOnTheScreen();
    expect(screen.queryByText('Fruits')).toBeNull();
  });

  it('empties the text with the clear button', async () => {
    await render(
      <Autocomplete defaultValue="Apple" items={FRUITS}>
        <Autocomplete.Input accessibilityLabel="Fruit" clearLabel="Effacer" showClear />
      </Autocomplete>,
    );

    await fireEvent.press(screen.getByRole('button', { name: 'Effacer' }));

    expect(input()).toHaveDisplayValue('');
    expect(screen.queryByRole('button', { name: 'Effacer' })).toBeNull();
  });

  it.each([{ disabled: true }, { editable: false }, { readOnly: true }])(
    'renders no clear button with %p',
    async (props) => {
      await render(
        <Autocomplete defaultValue="Apple" items={FRUITS}>
          <Autocomplete.Input accessibilityLabel="Fruit" showClear {...props} />
        </Autocomplete>,
      );

      expect(screen.queryByRole('button', { name: 'Clear' })).toBeNull();
    },
  );

  it('stays closed while disabled', async () => {
    await renderFruits({ defaultOpen: true, disabled: true });

    expect(input()).toBeDisabled();
    expect(options()).toEqual([]);
  });

  it('closes when the keyboard hides', async () => {
    const listeners = jest.spyOn(Keyboard, 'addListener');
    await renderFruits({ defaultOpen: true });
    await waitFor(() => expect(options()).toEqual(FRUITS));

    await act(() => {
      for (const [event, listener] of listeners.mock.calls) {
        if (event === 'keyboardDidHide') listener({} as KeyboardEvent);
      }
    });

    expect(options()).toEqual([]);
    listeners.mockRestore();
  });

  it('reads its status out on iOS as it opens and changes', async () => {
    const announce = jest
      .spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions')
      .mockClear();
    const status = (count: number) => (
      <>
        <Autocomplete defaultOpen items={FRUITS}>
          <Autocomplete.Input accessibilityLabel="Fruit" />
          <Autocomplete.Content>
            <Autocomplete.Status>{count} suggestions</Autocomplete.Status>
          </Autocomplete.Content>
        </Autocomplete>
        <PortalHost />
      </>
    );
    await render(status(3));
    await screen.findByText('3 suggestions');
    await screen.rerender(status(1));

    expect(announce.mock.calls.map(([text]) => text)).toEqual(['3 suggestions', '1 suggestions']);
    announce.mockRestore();
  });

  it('opens above the input when the space under it is short', async () => {
    let call = 0;
    // The layer, a whole screen, then the input at its bottom, on every frame.
    nativeMethods.default.measureInWindow.mockImplementation(
      (callback: (x: number, y: number, width: number, height: number) => void) =>
        call++ % 2 === 0 ? callback(0, 0, 400, 800) : callback(20, 740, 360, 32),
    );
    await renderFruits({ defaultOpen: true });
    await waitFor(() => expect(options()).toEqual(FRUITS));

    expect(screen.getByTestId('popup', { includeHiddenElements: true }).parent).toHaveStyle({
      bottom: 64,
      left: 20,
      width: 360,
    });
  });
});

describe('Form.Autocomplete', () => {
  it('binds the text and the picked item to the field, named by its label', async () => {
    const onSubmit = jest.fn();

    function City() {
      const form = useForm({ defaultValues: { city: '' } });

      return (
        <Form form={form} onSubmit={onSubmit}>
          <Form.Field label="Fruit" name="city">
            <Form.Autocomplete items={FRUITS}>
              <Form.Autocomplete.Input />
              <Form.Autocomplete.Content>
                <Form.Autocomplete.List>{renderItem}</Form.Autocomplete.List>
              </Form.Autocomplete.Content>
            </Form.Autocomplete>
          </Form.Field>
          <Text>{form.watch('city')}</Text>
        </Form>
      );
    }

    await render(
      <>
        <City />
        <PortalHost />
      </>,
    );

    await fireEvent.changeText(input(), 'Papaya');
    expect(screen.getByText('Papaya')).toBeOnTheScreen();

    await fireEvent.changeText(input(), 'app');
    await pick('Apple');
    await fireEvent(input(), 'submitEditing');

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit.mock.calls[0][0]).toEqual({ city: 'Apple' });
  });
});
