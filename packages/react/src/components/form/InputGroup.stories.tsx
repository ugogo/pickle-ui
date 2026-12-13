import type { Meta, StoryObj } from '@storybook/react-vite';

import { IconEye, IconEyeOff, IconSearch } from '@tabler/icons-react';
import * as React from 'react';

import { Button } from '../Button';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Checkbox } from './Checkbox';
import { InputGroup, type InputGroupInputProps } from './InputGroup';

const meta = {
  component: InputGroup,
  parameters: {
    layout: 'fullscreen',
  },
  title: 'components/Form/InputGroup',
} satisfies Meta<typeof InputGroup>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const STATE_COLUMNS = [
  { key: 'default', label: 'Default' },
  { key: 'focus', label: 'Focus' },
  { key: 'disabled', label: 'Disabled' },
  { key: 'invalid', label: 'Invalid' },
];

const PATTERN_ROWS = [
  {
    description: 'Leading icon addon',
    key: 'search',
    label: 'Search',
  },
  {
    description: 'Trailing visibility toggle',
    key: 'password',
    label: 'Password',
  },
  {
    description: 'Leading text addon',
    key: 'currency',
    label: 'Currency',
  },
  {
    description: 'Trailing text addon',
    key: 'domain',
    label: 'Domain',
  },
  {
    description: 'Trailing checkbox',
    key: 'checkbox',
    label: 'Checkbox',
  },
];

function InputGroupMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const inputProps = {
    'aria-invalid': column.key === 'invalid' || undefined,
    className: column.key === 'focus' ? 'pseudo-focus-visible' : undefined,
    disabled: column.key === 'disabled',
  };

  if (row.key === 'search') {
    return (
      <InputGroup className="w-full max-w-64">
        <InputGroup.Addon>
          <IconSearch aria-hidden size={16} />
        </InputGroup.Addon>
        <InputGroup.Input aria-label="Search" placeholder="Search…" type="search" {...inputProps} />
      </InputGroup>
    );
  }

  if (row.key === 'password') {
    return <PasswordInputGroupCell {...inputProps} />;
  }

  if (row.key === 'currency') {
    return (
      <InputGroup className="w-full max-w-64">
        <InputGroup.Addon>$</InputGroup.Addon>
        <InputGroup.Input aria-label="Amount in USD" defaultValue="1200" {...inputProps} />
      </InputGroup>
    );
  }

  if (row.key === 'domain') {
    return (
      <InputGroup className="w-full max-w-64">
        <InputGroup.Input
          aria-label="Pickle subdomain ending in .dev"
          defaultValue="pickle"
          {...inputProps}
        />
        <InputGroup.Addon align="inline-end">.dev</InputGroup.Addon>
      </InputGroup>
    );
  }

  if (row.key === 'checkbox') {
    return (
      <InputGroup className="w-full max-w-64">
        <InputGroup.Input aria-label="Pattern" placeholder="Find…" {...inputProps} />
        <InputGroup.Addon align="inline-end">
          <Checkbox disabled={inputProps.disabled} label="Regex" size="sm" />
        </InputGroup.Addon>
      </InputGroup>
    );
  }

  return null;
}

function PasswordInputGroupCell(inputProps: InputGroupInputProps) {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <InputGroup className="w-full max-w-64">
      <InputGroup.Input
        aria-label="Password with toggle visibility"
        placeholder="Enter your password"
        type={showPassword ? 'text' : 'password'}
        {...inputProps}
      />
      <InputGroup.Addon align="inline-end">
        <Button
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          disabled={inputProps.disabled}
          onClick={() => setShowPassword((visible) => !visible)}
          size="icon-xs"
          type="button"
          variant="ghost"
        >
          {showPassword ? <IconEyeOff aria-hidden size={16} /> : <IconEye aria-hidden size={16} />}
        </Button>
      </InputGroup.Addon>
    </InputGroup>
  );
}

export const All: StoryDefinition = {
  render: () => (
    <Story.Layout className="max-w-6xl" title="InputGroup">
      <Story.Section title="Patterns and states">
        <Story.Matrix
          Cell={InputGroupMatrixCell}
          cellWidth="16rem"
          columns={STATE_COLUMNS}
          rows={PATTERN_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
