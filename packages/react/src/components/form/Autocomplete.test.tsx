import { act, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Autocomplete } from './Autocomplete';

const FRUITS = ['Apple', 'Banana', 'Cherry'];

function getInput() {
  return screen.getByRole('combobox', { name: 'Fruit' });
}

function options() {
  return screen.queryAllByRole('option').map((option) => option.textContent);
}

function renderItem(fruit: string) {
  return (
    <Autocomplete.Item key={fruit} value={fruit}>
      {fruit}
    </Autocomplete.Item>
  );
}

function type(value: string) {
  // Base UI only treats events with an inputType as typed queries.
  fireEvent.input(getInput(), { inputType: 'insertText', target: { value } });
}

describe('Autocomplete', () => {
  it('gives a className function the state of its part', () => {
    render(
      <Autocomplete defaultOpen items={FRUITS}>
        <Autocomplete.Input
          aria-label="Fruit"
          className={({ open }) => (open ? 'is-open' : 'is-closed')}
        />
        <Autocomplete.Content>
          <Autocomplete.List>
            {(fruit: string) => (
              <Autocomplete.Item
                className={({ highlighted }) => (highlighted ? 'px-8' : 'px-4')}
                key={fruit}
                value={fruit}
              >
                {fruit}
              </Autocomplete.Item>
            )}
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete>,
    );

    expect(document.querySelector('[data-slot=autocomplete-input-group]')).toHaveClass('is-open');
    expect(screen.getByRole('option', { name: 'Apple' })).toHaveClass('px-4', 'text-sm');
    expect(screen.getByRole('option', { name: 'Apple' })).not.toHaveClass('px-2');
  });

  it('keeps text that matches no item as the value', async () => {
    const handleValueChange = vi.fn();

    render(
      <Autocomplete items={FRUITS} onValueChange={handleValueChange}>
        <Autocomplete.Input aria-label="Fruit" />
        <Autocomplete.Content>
          <Autocomplete.Empty>No suggestion.</Autocomplete.Empty>
          <Autocomplete.List>{renderItem}</Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete>,
    );

    type('Papaya');
    expect(await screen.findByText('No suggestion.')).toBeInTheDocument();

    fireEvent.blur(getInput());

    expect(getInput()).toHaveValue('Papaya');
    expect(handleValueChange).toHaveBeenLastCalledWith('Papaya', expect.anything());
  });

  it('fills the input with the picked item', () => {
    const handleValueChange = vi.fn();

    render(
      <Autocomplete
        items={[{ label: 'Banana', value: 'banana' }]}
        onValueChange={handleValueChange}
      >
        <Autocomplete.Input aria-label="Fruit" />
        <Autocomplete.Content>
          <Autocomplete.List>
            {(fruit: { label: string; value: string }) => (
              <Autocomplete.Item key={fruit.value} value={fruit}>
                {fruit.label}
              </Autocomplete.Item>
            )}
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete>,
    );

    type('ba');
    fireEvent.click(screen.getByRole('option', { name: 'Banana' }));

    expect(getInput()).toHaveValue('Banana');
    expect(handleValueChange).toHaveBeenLastCalledWith('Banana', expect.anything());
  });

  it('opens when tabbed to, unless openOnInputClick is off', () => {
    const handleOpenChange = vi.fn();
    const renderFruit = (openOnInputClick?: boolean) => (
      <Autocomplete
        items={FRUITS}
        onOpenChange={handleOpenChange}
        openOnInputClick={openOnInputClick}
      >
        <Autocomplete.Input aria-label="Fruit" />
        <Autocomplete.Content>
          <Autocomplete.List>{renderItem}</Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete>
    );
    const tabIn = () => {
      act(() => getInput().focus());
      fireEvent.keyUp(getInput(), { key: 'Tab' });
    };
    const { unmount } = render(renderFruit());

    tabIn();
    expect(options()).toEqual(FRUITS);
    expect(handleOpenChange).toHaveBeenCalledExactlyOnceWith(true, expect.anything());

    unmount();
    render(renderFruit(false));

    tabIn();
    expect(options()).toEqual([]);
  });

  it('stays closed when code focuses it', () => {
    render(
      <Autocomplete items={FRUITS}>
        <Autocomplete.Input aria-label="Fruit" />
        <Autocomplete.Content>
          <Autocomplete.List>{renderItem}</Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete>,
    );

    act(() => getInput().focus());

    expect(getInput()).toHaveFocus();
    expect(options()).toEqual([]);
  });

  it('highlights the first suggestion, so Enter picks it', () => {
    render(
      <Autocomplete items={FRUITS}>
        <Autocomplete.Input aria-label="Fruit" />
        <Autocomplete.Content>
          <Autocomplete.List>{renderItem}</Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete>,
    );

    type('an');
    fireEvent.keyDown(getInput(), { key: 'Enter' });

    expect(getInput()).toHaveValue('Banana');
  });

  it('leaves the typed text alone with inline completion', () => {
    render(
      <Autocomplete items={FRUITS} mode="both">
        <Autocomplete.Input aria-label="Fruit" />
        <Autocomplete.Content>
          <Autocomplete.List>{renderItem}</Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete>,
    );

    type('an');
    expect(getInput()).toHaveValue('an');

    fireEvent.keyDown(getInput(), { key: 'ArrowDown' });
    expect(getInput()).toHaveValue('Banana');
  });

  it('clears the text with the clear button', () => {
    render(
      <Autocomplete defaultValue="Apple" items={FRUITS}>
        <Autocomplete.Input aria-label="Fruit" clearLabel="Effacer" showClear />
      </Autocomplete>,
    );

    fireEvent.click(screen.getByLabelText('Effacer'));

    expect(getInput()).toHaveValue('');
  });

  it('hides the clear button beside an input it cannot empty', () => {
    render(
      <Autocomplete defaultValue="Apple" items={FRUITS} readOnly>
        <Autocomplete.Input aria-label="Fruit" showClear />
      </Autocomplete>,
    );

    // jsdom loads no stylesheet, so this checks what the class reads.
    expect(getInput()).toHaveClass('peer');
    expect(getInput().matches(':read-only')).toBe(true);
    expect(screen.getByLabelText('Clear')).toHaveClass('peer-read-only:hidden');
  });

  it('takes the height of a small input', () => {
    render(
      <Autocomplete items={FRUITS}>
        <Autocomplete.Input aria-label="Fruit" showClear size="sm" />
      </Autocomplete>,
    );

    expect(getInput()).toHaveClass('h-7', 'pe-8');
  });

  it('suggests grouped items under their label', () => {
    const groups = [
      { items: FRUITS, value: 'Fruits' },
      { items: ['Carrot'], value: 'Vegetables' },
    ];

    render(
      <Autocomplete items={groups}>
        <Autocomplete.Input aria-label="Fruit" />
        <Autocomplete.Content>
          <Autocomplete.List>
            {(group: (typeof groups)[number]) => (
              <Autocomplete.Group items={group.items} key={group.value}>
                <Autocomplete.GroupLabel>{group.value}</Autocomplete.GroupLabel>
                <Autocomplete.Collection>{renderItem}</Autocomplete.Collection>
              </Autocomplete.Group>
            )}
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete>,
    );

    type('car');

    expect(screen.getByRole('group', { name: 'Vegetables' })).toBeInTheDocument();
    expect(screen.queryByText('Fruits')).not.toBeInTheDocument();
    expect(options()).toEqual(['Carrot']);
  });

  it('offers the typed text when the app adds it to the items', () => {
    const handlePick = vi.fn();

    function CreatableFruit() {
      const [text, setText] = React.useState('');

      return (
        <Autocomplete
          items={text ? [...FRUITS, text] : FRUITS}
          onValueChange={(nextText, { reason }) => {
            setText(nextText);

            if (reason === 'item-press') {
              handlePick(nextText);
            }
          }}
        >
          <Autocomplete.Input aria-label="Fruit" />
          <Autocomplete.Content>
            <Autocomplete.List>{renderItem}</Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete>
      );
    }

    render(<CreatableFruit />);

    type('an');
    expect(options()).toEqual(['Banana', 'an']);

    type('Papaya');
    expect(handlePick).not.toHaveBeenCalled();

    fireEvent.keyDown(getInput(), { key: 'Enter' });
    expect(handlePick).toHaveBeenCalledExactlyOnceWith('Papaya');
    expect(getInput()).toHaveValue('Papaya');
  });

  it('renders its popup in the portal container', () => {
    const container = document.createElement('div');

    document.body.append(container);
    render(
      <Autocomplete items={FRUITS}>
        <Autocomplete.Input aria-label="Fruit" />
        <Autocomplete.Content portalProps={{ container }}>
          <Autocomplete.List>{renderItem}</Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete>,
    );

    type('a');

    expect(container).toContainElement(screen.getByRole('option', { name: 'Apple' }));
    container.remove();
  });
});
