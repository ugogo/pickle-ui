import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { IconEye, IconEyeOff, IconSearch } from '@tabler/icons-react-native';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { Button } from '../Button';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { YStack } from '../layout/YStack';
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
  { key: 'focus', label: 'Focus' },
  { key: 'disabled', label: 'Disabled' },
];

const PATTERN_ROWS = [
  { description: 'Leading icon addon', key: 'search', label: 'Search' },
  {
    description: 'Trailing visibility toggle',
    key: 'password',
    label: 'Password',
  },
  { description: 'Trailing text addon', key: 'domain', label: 'Domain' },
  { description: 'align="block-start"', key: 'block-start', label: 'Block start' },
  {
    description: 'InputGroup.Textarea with a block-end addon',
    key: 'textarea',
    label: 'Textarea',
  },
  { description: 'On the search input', key: 'invalid', label: 'Invalid' },
];

const SIZE_COLUMNS = [
  { key: 'sm', label: 'Small' },
  { key: 'md', label: 'Medium' },
  { key: 'lg', label: 'Large' },
];

const SIZE_ROWS = [{ description: 'size on InputGroup.Input', key: 'search', label: 'Search' }];

function InputGroupMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const inputProps = {
    disabled: column.key === 'disabled',
    invalid: row.key === 'invalid',
    ref: column.key === 'focus' ? sendFocus : undefined,
  };

  if (row.key === 'search' || row.key === 'invalid') {
    return (
      <InputGroup>
        <InputGroup.Addon>
          <InputGroup.Icon icon={IconSearch} />
        </InputGroup.Addon>
        <InputGroup.Input
          accessibilityLabel="Search"
          inputMode="search"
          placeholder="Search…"
          {...inputProps}
        />
      </InputGroup>
    );
  }

  if (row.key === 'password') {
    return (
      <InputGroup>
        <InputGroup.Input
          accessibilityLabel="Password with toggle visibility"
          placeholder="Enter your password"
          secureTextEntry
          {...inputProps}
        />
        <InputGroup.Button accessibilityLabel="Show password" disabled={inputProps.disabled}>
          <InputGroup.Icon icon={IconEye} />
        </InputGroup.Button>
      </InputGroup>
    );
  }

  if (row.key === 'block-start') {
    return (
      <InputGroup>
        <InputGroup.Addon align="block-start">
          <InputGroup.Text>Full name</InputGroup.Text>
        </InputGroup.Addon>
        <InputGroup.Input
          accessibilityLabel="Full name"
          placeholder="Ada Lovelace"
          {...inputProps}
        />
      </InputGroup>
    );
  }

  if (row.key === 'textarea') {
    return (
      <InputGroup>
        <InputGroup.Textarea
          accessibilityLabel="Message"
          placeholder="Write a message…"
          {...inputProps}
        />
        <InputGroup.Addon align="block-end">
          <InputGroup.Text>Draft</InputGroup.Text>
          <Button className="ms-auto" disabled={inputProps.disabled} size="sm">
            Send
          </Button>
        </InputGroup.Addon>
      </InputGroup>
    );
  }

  return (
    <InputGroup>
      <InputGroup.Input
        accessibilityLabel="Pickle subdomain ending in .dev"
        defaultValue="pickle"
        {...inputProps}
      />
      <InputGroup.Addon align="inline-end">.dev</InputGroup.Addon>
    </InputGroup>
  );
}

function LongAddons() {
  return (
    <YStack className="max-w-64" gap={3}>
      <InputGroup>
        <InputGroup.Input accessibilityLabel="Domain" defaultValue="pickle" />
        <InputGroup.Addon align="inline-end">.engineering.example.com/people</InputGroup.Addon>
      </InputGroup>
      <InputGroup>
        <InputGroup.Addon>
          <InputGroup.Icon icon={IconSearch} />
          <InputGroup.Text>All the projects of the team</InputGroup.Text>
        </InputGroup.Addon>
        <InputGroup.Input accessibilityLabel="Search" placeholder="Search…" />
      </InputGroup>
    </YStack>
  );
}

/** The input tells the group about its focus event, so the story sends it one without moving the focus. */
function sendFocus(input: unknown) {
  const node = input as null | { dispatchEvent: (event: Event) => void };

  node?.dispatchEvent(new Event('focusin', { bubbles: true }));
}

function SizeMatrixCell({ column }: ComponentMatrixCellProps) {
  const size = column.key as 'lg' | 'md' | 'sm';

  return (
    <InputGroup>
      <InputGroup.Addon>
        <InputGroup.Icon icon={IconSearch} />
      </InputGroup.Addon>
      <InputGroup.Input accessibilityLabel={`Search, ${size}`} placeholder="Search…" size={size} />
    </InputGroup>
  );
}

export const Default: StoryDefinition = {
  render: () => (
    <InputGroup className="max-w-sm">
      <InputGroup.Addon>
        <InputGroup.Icon icon={IconSearch} />
      </InputGroup.Addon>
      <InputGroup.Input accessibilityLabel="Search" inputMode="search" placeholder="Search…" />
    </InputGroup>
  ),
};

/** `align="block-end"` puts the addon under the control, as a toolbar. */
export const WithTextarea: StoryDefinition = {
  render: () => (
    <InputGroup className="max-w-sm">
      <InputGroup.Textarea accessibilityLabel="Message" placeholder="Write a message…" />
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
 * `Form.InputGroup.Input` is the bound part: an invalid value frames the whole group.
 * `Button` is a ghost icon button in a trailing addon: it needs an `accessibilityLabel`.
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
            <Form.InputGroup.Input autoComplete="new-password" secureTextEntry={!isVisible} />
            <Form.InputGroup.Button
              accessibilityLabel={isVisible ? 'Hide password' : 'Show password'}
              onPress={() => setVisible(!isVisible)}
            >
              <Form.InputGroup.Icon icon={isVisible ? IconEyeOff : IconEye} />
            </Form.InputGroup.Button>
          </Form.InputGroup>
        </Form.Field>
        <Form.Button className="self-start">Create account</Form.Button>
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
          cellClassName="items-stretch"
          columns={STATE_COLUMNS}
          rows={PATTERN_ROWS}
        />
      </Story.Section>
      <Story.Section title="Sizes">
        <Story.Matrix
          Cell={SizeMatrixCell}
          cellClassName="items-stretch"
          columns={SIZE_COLUMNS}
          rows={SIZE_ROWS}
        />
      </Story.Section>

      <Story.Section title="Edge cases">
        <YStack gap={3}>
          <Text tone="muted" variant="small">
            An addon wider than the room it has
          </Text>
          <LongAddons />
        </YStack>
      </Story.Section>
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
