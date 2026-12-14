import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { IconEye, IconEyeOff, IconSearch } from '@tabler/icons-react';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { Button } from '../Button';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Checkbox } from './Checkbox';
import { Form } from './Form';
import { InputGroup, type InputGroupInputProps } from './InputGroup';

const meta = {
  component: InputGroup,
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
];

const SIZE_COLUMNS = [
  { key: 'sm', label: 'sm' },
  { key: 'md', label: 'md' },
  { key: 'lg', label: 'lg' },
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
        <InputGroup.Input aria-label="Search" placeholder="Search…" type="search" {...inputProps} />
        <InputGroup.Addon>
          <IconSearch aria-hidden size={16} />
        </InputGroup.Addon>
      </InputGroup>
    );
  }

  if (row.key === 'password') {
    return <PasswordInputGroupCell {...inputProps} />;
  }

  if (row.key === 'currency') {
    return (
      <InputGroup className="w-full max-w-64">
        <InputGroup.Input aria-label="Amount in USD" defaultValue="1200" {...inputProps} />
        <InputGroup.Addon>$</InputGroup.Addon>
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

  if (row.key === 'block-start') {
    return (
      <InputGroup className="w-full max-w-64">
        <InputGroup.Input aria-label="Full name" placeholder="Ada Lovelace" {...inputProps} />
        <InputGroup.Addon align="block-start">
          <InputGroup.Text>Full name</InputGroup.Text>
        </InputGroup.Addon>
      </InputGroup>
    );
  }

  if (row.key === 'textarea') {
    return (
      <InputGroup className="w-full max-w-64">
        <InputGroup.Textarea aria-label="Message" placeholder="Write a message…" {...inputProps} />
        <InputGroup.Addon align="block-end">
          <InputGroup.Text>Markdown</InputGroup.Text>
          <Button className="ms-auto" disabled={inputProps.disabled} size="sm">
            Send
          </Button>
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

function SizeMatrixCell({ column }: ComponentMatrixCellProps) {
  const size = column.key as 'lg' | 'md' | 'sm';

  return (
    <InputGroup className="w-full max-w-64">
      <InputGroup.Input aria-label={`Search, ${size}`} placeholder="Search…" size={size} />
      <InputGroup.Addon>
        <IconSearch aria-hidden size={16} />
      </InputGroup.Addon>
    </InputGroup>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <InputGroup className="max-w-sm">
      <InputGroup.Input aria-label="Search" placeholder="Search…" type="search" />
      <InputGroup.Addon>
        <IconSearch aria-hidden size={16} />
      </InputGroup.Addon>
    </InputGroup>
  ),
};

/** An addon goes before the input, or after it with `align="inline-end"`. */
export const WithText: StoryDefinition = {
  render: () => (
    <div className="grid max-w-sm gap-3">
      <InputGroup>
        <InputGroup.Input aria-label="Amount in USD" defaultValue="1200" inputMode="decimal" />
        <InputGroup.Addon>$</InputGroup.Addon>
      </InputGroup>
      <InputGroup>
        <InputGroup.Input aria-label="Pickle subdomain ending in .dev" defaultValue="pickle" />
        <InputGroup.Addon align="inline-end">.dev</InputGroup.Addon>
      </InputGroup>
    </div>
  ),
};

/** `InputGroup.Button` is a ghost icon button in a trailing addon. */
export const WithButton: StoryDefinition = {
  render: () => {
    const [visible, setVisible] = React.useState(false);

    return (
      <InputGroup className="max-w-sm">
        <InputGroup.Input
          aria-label="Password"
          autoComplete="current-password"
          placeholder="Enter your password"
          type={visible ? 'text' : 'password'}
        />
        <InputGroup.Button
          aria-label={visible ? 'Hide password' : 'Show password'}
          onClick={() => setVisible(!visible)}
        >
          {visible ? <IconEyeOff aria-hidden size={16} /> : <IconEye aria-hidden size={16} />}
        </InputGroup.Button>
      </InputGroup>
    );
  },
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

/** `Form.InputGroup.Input` is the bound part: the field names it and shows its error. */
export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { website: '' },
      resolver: zodResolver(z.object({ website: z.string().trim().min(1, 'Enter a domain.') })),
    });

    return (
      <Form className="max-w-sm" form={form} onSubmit={() => form.reset()}>
        <Form.Field label="Website" name="website">
          <Form.InputGroup>
            <Form.InputGroup.Addon>https://</Form.InputGroup.Addon>
            <Form.InputGroup.Input inputMode="url" placeholder="pickle.dev" />
          </Form.InputGroup>
        </Form.Field>
        <Form.Button type="submit">Save website</Form.Button>
      </Form>
    );
  },
};

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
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

      <Story.Section title="Sizes">
        <Story.Matrix
          Cell={SizeMatrixCell}
          cellWidth="16rem"
          columns={SIZE_COLUMNS}
          rows={[{ description: 'size on InputGroup.Input', key: 'search', label: 'Search' }]}
        />
      </Story.Section>
    </Story.Layout>
  ),
};
