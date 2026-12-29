import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { IconEye, IconEyeOff, IconSearch } from '@tabler/icons-react';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { Button } from '../Button';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { Form } from './Form';
import { InputGroup } from './InputGroup';

const meta = {
  component: InputGroup,
  subcomponents: {
    'InputGroup.Addon': InputGroup.Addon,
    'InputGroup.Button': InputGroup.Button,
    'InputGroup.Icon': InputGroup.Icon,
    'InputGroup.Input': InputGroup.Input,
    'InputGroup.Text': InputGroup.Text,
    'InputGroup.Textarea': InputGroup.Textarea,
  },
  title: 'Forms/InputGroup',
} satisfies Meta<typeof InputGroup>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const STATE_COLUMNS = [
  { key: 'default', label: 'Default' },
  { key: 'hover', label: 'Hover' },
  { key: 'focus', label: 'Focus' },
  { key: 'disabled', label: 'Disabled' },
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
    description: 'Trailing text addon',
    key: 'domain',
    label: 'Domain',
  },
  {
    description: 'align="block-start"',
    key: 'block-start',
    label: 'Block start',
  },
  {
    description: 'InputGroup.Textarea with a block-end addon',
    key: 'textarea',
    label: 'Textarea',
  },
  { description: 'aria-invalid on the search input', key: 'invalid', label: 'Invalid' },
];

const SIZE_COLUMNS = [
  { key: 'sm', label: 'sm' },
  { key: 'md', label: 'md' },
  { key: 'lg', label: 'lg' },
];

const SIZE_ROWS = [{ description: 'size on InputGroup.Input', key: 'search', label: 'Search' }];

function InputGroupMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const className = column.key === 'hover' ? 'pseudo-hover' : undefined;
  const inputProps = {
    'aria-invalid': row.key === 'invalid' || undefined,
    className: column.key === 'focus' ? 'pseudo-focus-visible' : undefined,
    disabled: column.key === 'disabled',
  };

  if (row.key === 'search' || row.key === 'invalid') {
    return (
      <InputGroup className={className}>
        <InputGroup.Addon>
          <InputGroup.Icon icon={IconSearch} />
        </InputGroup.Addon>
        <InputGroup.Input aria-label="Search" placeholder="Search…" type="search" {...inputProps} />
      </InputGroup>
    );
  }

  if (row.key === 'password') {
    return (
      <InputGroup className={className}>
        <InputGroup.Input
          aria-label="Password with toggle visibility"
          placeholder="Enter your password"
          type="password"
          {...inputProps}
        />
        <InputGroup.Button aria-label="Show password" disabled={inputProps.disabled}>
          <InputGroup.Icon icon={IconEye} />
        </InputGroup.Button>
      </InputGroup>
    );
  }

  if (row.key === 'domain') {
    return (
      <InputGroup className={className}>
        <InputGroup.Input
          aria-label="Pickle subdomain ending in .dev"
          defaultValue="pickle"
          {...inputProps}
        />
        <InputGroup.Addon align="inline-end">.dev</InputGroup.Addon>
      </InputGroup>
    );
  }

  if (row.key === 'block-start') {
    return (
      <InputGroup className={className}>
        <InputGroup.Addon align="block-start">
          <InputGroup.Text>Full name</InputGroup.Text>
        </InputGroup.Addon>
        <InputGroup.Input aria-label="Full name" placeholder="Ada Lovelace" {...inputProps} />
      </InputGroup>
    );
  }

  return (
    <InputGroup className={className}>
      <InputGroup.Textarea aria-label="Message" placeholder="Write a message…" {...inputProps} />
      <InputGroup.Addon align="block-end">
        <InputGroup.Text>Draft</InputGroup.Text>
        <Button className="ms-auto" disabled={inputProps.disabled} size="sm">
          Send
        </Button>
      </InputGroup.Addon>
    </InputGroup>
  );
}

function LongAddons() {
  return (
    <div className="grid max-w-64 gap-3">
      <InputGroup>
        <InputGroup.Input aria-label="Domain" defaultValue="pickle" />
        <InputGroup.Addon align="inline-end">.engineering.example.com/people</InputGroup.Addon>
      </InputGroup>
      <InputGroup>
        <InputGroup.Addon>
          <InputGroup.Icon icon={IconSearch} />
          <InputGroup.Text>All the projects of the team</InputGroup.Text>
        </InputGroup.Addon>
        <InputGroup.Input aria-label="Search" placeholder="Search…" />
      </InputGroup>
    </div>
  );
}

function SizeMatrixCell({ column }: ComponentMatrixCellProps) {
  const size = column.key as 'lg' | 'md' | 'sm';

  return (
    <InputGroup>
      <InputGroup.Addon>
        <InputGroup.Icon icon={IconSearch} />
      </InputGroup.Addon>
      <InputGroup.Input aria-label={`Search, ${size}`} placeholder="Search…" size={size} />
    </InputGroup>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <InputGroup className="max-w-sm">
      <InputGroup.Addon>
        <InputGroup.Icon icon={IconSearch} />
      </InputGroup.Addon>
      <InputGroup.Input aria-label="Search" placeholder="Search…" type="search" />
    </InputGroup>
  ),
};

/** `align="block-end"` puts the addon under the control, as a toolbar. */
export const WithTextarea: StoryDefinition = {
  render: () => (
    <InputGroup className="max-w-sm">
      <InputGroup.Textarea aria-label="Message" placeholder="Write a message…" />
      <InputGroup.Addon align="block-end">
        <InputGroup.Text>Markdown</InputGroup.Text>
        <Button className="ms-auto" size="sm">
          Send
        </Button>
      </InputGroup.Addon>
    </InputGroup>
  ),
};

/**
 * `Form.InputGroup.Input` is the bound part: the field names it and shows its error.
 * `Button` is a ghost icon button in a trailing addon.
 */
export const InForm: StoryDefinition = {
  render: () => {
    const [isVisible, setVisible] = React.useState(false);
    const form = useForm({
      defaultValues: { password: '' },
      resolver: zodResolver(
        z.object({ password: z.string().min(8, 'Use at least 8 characters.') }),
      ),
    });

    return (
      <Form className="max-w-sm" form={form} onSubmit={() => form.reset()}>
        <Form.Field label="Password" name="password">
          <Form.InputGroup>
            <Form.InputGroup.Input
              autoComplete="new-password"
              type={isVisible ? 'text' : 'password'}
            />
            <Form.InputGroup.Button
              aria-label={isVisible ? 'Hide password' : 'Show password'}
              onClick={() => setVisible(!isVisible)}
            >
              <Form.InputGroup.Icon icon={isVisible ? IconEyeOff : IconEye} />
            </Form.InputGroup.Button>
          </Form.InputGroup>
        </Form.Field>
        <Form.Button type="submit">Create account</Form.Button>
      </Form>
    );
  },
};

export const Review: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="InputGroup">
      <Story.Section title="Variants and states">
        <Story.Matrix
          Cell={InputGroupMatrixCell}
          cellWidth="11rem"
          columns={STATE_COLUMNS}
          rows={PATTERN_ROWS}
        />
      </Story.Section>

      <Story.Section title="Sizes">
        <Story.Matrix
          Cell={SizeMatrixCell}
          cellWidth="16rem"
          columns={SIZE_COLUMNS}
          rows={SIZE_ROWS}
        />
      </Story.Section>

      <Story.Section title="Edge cases">
        <div className="grid gap-3">
          <Text tone="muted" variant="small">
            An addon wider than the room it has
          </Text>
          <LongAddons />
        </div>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
