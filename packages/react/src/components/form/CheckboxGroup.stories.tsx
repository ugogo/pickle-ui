import type { Meta, StoryObj } from '@storybook/react-vite';

import { expect } from 'storybook/test';

import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Checkbox } from './Checkbox';
import { CheckboxGroup, type CheckboxGroupProps } from './CheckboxGroup';

const meta = {
  component: CheckboxGroup,
  parameters: {
    layout: 'fullscreen',
  },
  title: 'components/Form/CheckboxGroup',
} satisfies Meta<typeof CheckboxGroup>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const FRAMEWORKS = [
  { label: 'Next.js', value: 'next' },
  { label: 'Vite', value: 'vite' },
  { label: 'Astro', value: 'astro' },
];

const STATE_COLUMNS: {
  description: string;
  key: string;
  label: string;
  props: Partial<CheckboxGroupProps>;
}[] = [
  { description: 'Nothing checked', key: 'empty', label: 'Empty', props: {} },
  {
    description: 'An array of the checked values',
    key: 'checked',
    label: 'Checked',
    props: { defaultValue: ['next', 'astro'] },
  },
  {
    description: 'Every checkbox',
    key: 'disabled',
    label: 'Disabled',
    props: { defaultValue: ['vite'], disabled: true },
  },
];

const LAYOUT_ROWS = [
  { description: 'One checkbox per value', key: 'list', label: 'List' },
  {
    description: 'A parent checkbox checks or clears allValues',
    key: 'parent',
    label: 'Parent',
  },
];

const STATE_PROPS = Object.fromEntries(
  STATE_COLUMNS.map((column) => [column.key, column.props]),
) as Record<string, Partial<CheckboxGroupProps>>;

function CheckboxGroupCell({ column, row }: ComponentMatrixCellProps) {
  const withParent = row.key === 'parent';

  return (
    <CheckboxGroup
      allValues={withParent ? FRAMEWORKS.map((framework) => framework.value) : undefined}
      aria-label={`${row.label} ${column.label}`}
      {...STATE_PROPS[column.key]}
    >
      {withParent ? <Checkbox label="All frameworks" parent /> : null}
      {FRAMEWORKS.map((framework) => (
        <Checkbox
          className={withParent ? 'ms-6' : undefined}
          key={framework.value}
          label={framework.label}
          value={framework.value}
        />
      ))}
    </CheckboxGroup>
  );
}

export const All: StoryDefinition = {
  play: async ({ canvas, userEvent }) => {
    // The first parent checkbox is in the "Parent" row's "Empty" column, the fourth group.
    await userEvent.click(canvas.getAllByRole('checkbox', { name: 'All frameworks' })[0]);

    for (const framework of FRAMEWORKS) {
      await expect(canvas.getAllByRole('checkbox', { name: framework.label })[3]).toBeChecked();
    }
  },
  render: () => (
    <Story.Layout className="max-w-5xl" title="CheckboxGroup">
      <Story.Section title="States">
        <Story.Matrix
          Cell={CheckboxGroupCell}
          cellWidth="12rem"
          columns={STATE_COLUMNS}
          rows={LAYOUT_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
