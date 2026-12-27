import { IconPlus } from '@tabler/icons-react';
import { render } from '@testing-library/react';
import { expect, it } from 'vitest';

import { Badge } from '../Badge';
import { Button } from '../Button';
import { InputGroup } from '../form/InputGroup';

it('draws the icon in its slot, hidden from screen readers, with its own classes', () => {
  const { container } = render(
    <>
      <Button>
        <Button.Icon className="text-info size-5" icon={IconPlus} />
        Add
      </Button>
      <Badge>
        <Badge.Icon icon={IconPlus} />
        New
      </Badge>
      <InputGroup>
        <InputGroup.Addon>
          <InputGroup.Icon icon={IconPlus} />
        </InputGroup.Addon>
      </InputGroup>
    </>,
  );

  const icons = [...container.querySelectorAll('svg')];

  expect(icons.map((icon) => icon.dataset.slot)).toEqual([
    'button-icon',
    'badge-icon',
    'input-group-icon',
  ]);

  expect(icons[1]).toHaveClass('size-3', 'opacity-80');
  expect(icons[2]).toHaveClass('size-4', 'opacity-80');
  expect(icons.every((icon) => icon.getAttribute('aria-hidden') === 'true')).toBe(true);
  expect(icons[0]).toHaveClass('size-5', 'text-info');
  expect(icons[0]).not.toHaveClass('size-4');
});

it('trims the padding of a button on the side of the icon', () => {
  const { getByRole } = render(
    <Button>
      Next
      <Button.Icon icon={IconPlus} />
    </Button>,
  );

  expect(getByRole('button')).toHaveAttribute('data-icon-end');
});
