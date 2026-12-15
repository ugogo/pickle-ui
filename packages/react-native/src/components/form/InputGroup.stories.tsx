import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { IconEye, IconEyeOff, IconSearch } from '@tabler/icons-react-native';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { useColorToken } from '../../hooks/useColorToken';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { YStack } from '../layout/YStack';
import { Text } from '../Text';
import { Form } from './Form';
import { InputGroup, type InputGroupInputProps } from './InputGroup';

const meta = {
  component: InputGroup,
  subcomponents: {
    'InputGroup.Addon': InputGroup.Addon,
    'InputGroup.Button': InputGroup.Button,
    'InputGroup.Input': InputGroup.Input,
    'InputGroup.Text': InputGroup.Text,
  },
  title: 'Forms/InputGroup',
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
  { description: 'Leading icon addon', key: 'search', label: 'Search' },
  {
    description: 'Trailing visibility toggle',
    key: 'password',
    label: 'Password',
  },
  { description: 'Trailing text addon', key: 'domain', label: 'Domain' },
  { description: 'align="block-start"', key: 'block-start', label: 'Block start' },
];

/** Icons don't inherit a color on native: pass it with `useColorToken`. */
function InputGroupMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const inputProps = {
    disabled: column.key === 'disabled',
    invalid: column.key === 'invalid',
    ref: column.key === 'focus' ? sendFocus : undefined,
  };

  if (row.key === 'search') {
    return (
      <InputGroup>
        <InputGroup.Addon>
          <Story.Icon icon={IconSearch} />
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
    return <PasswordInputGroupCell {...inputProps} />;
  }

  if (row.key === 'block-start') {
    return (
      <InputGroup>
        <InputGroup.Addon align="block-start">Website</InputGroup.Addon>
        <InputGroup.Input accessibilityLabel="Website" defaultValue="pickle.dev" {...inputProps} />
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

function PasswordInputGroupCell(inputProps: InputGroupInputProps) {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <InputGroup>
      <InputGroup.Input
        accessibilityLabel="Password with toggle visibility"
        placeholder="Enter your password"
        secureTextEntry={!showPassword}
        {...inputProps}
      />
      <InputGroup.Button
        accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
        disabled={inputProps.disabled}
        onPress={() => setShowPassword((visible) => !visible)}
      >
        <Story.Icon icon={showPassword ? IconEyeOff : IconEye} />
      </InputGroup.Button>
    </InputGroup>
  );
}

/** The group hears its input's focus event, so the story sends it one without moving the focus. */
function sendFocus(input: unknown) {
  const node = input as null | { dispatchEvent: (event: Event) => void };

  node?.dispatchEvent(new Event('focusin', { bubbles: true }));
}

export const Default: StoryDefinition = {
  render: () => {
    const color = useColorToken('foreground');

    return (
      <InputGroup className="max-w-sm">
        <InputGroup.Addon>
          <IconSearch color={color} size={16} strokeWidth={2} />
        </InputGroup.Addon>
        <InputGroup.Input accessibilityLabel="Search" inputMode="search" placeholder="Search…" />
      </InputGroup>
    );
  },
};

/**
 * `InputGroup.Button` sits at the end; an icon alone needs an
 * `accessibilityLabel`. `InputGroup.Input` takes the state props.
 */
export const WithButton: StoryDefinition = {
  render: () => {
    const [password, setPassword] = React.useState('');
    const [visible, setVisible] = React.useState(false);
    const color = useColorToken('foreground');
    const Icon = visible ? IconEyeOff : IconEye;

    return (
      <YStack className="max-w-sm" gap={2}>
        <InputGroup>
          <InputGroup.Input
            accessibilityLabel="Password"
            autoComplete="new-password"
            onChangeText={setPassword}
            placeholder="Choose a password"
            secureTextEntry={!visible}
            value={password}
          />
          <InputGroup.Button
            accessibilityLabel={visible ? 'Hide password' : 'Show password'}
            onPress={() => setVisible(!visible)}
          >
            <Icon color={color} size={16} strokeWidth={2} />
          </InputGroup.Button>
        </InputGroup>
        <Text tone="muted">{password.length} of 12 characters.</Text>
      </YStack>
    );
  },
};

/** `Form.InputGroup.Input` is the bound part: an invalid value frames the whole group. */
export const InForm: StoryDefinition = {
  render: () => {
    const form = useForm({
      defaultValues: { subdomain: '' },
      resolver: zodResolver(
        z.object({ subdomain: z.string().trim().min(2, 'Use at least 2 characters.') }),
      ),
    });
    const [subdomain, setSubdomain] = React.useState('');

    return (
      <Form className="max-w-md" form={form} onSubmit={(values) => setSubdomain(values.subdomain)}>
        <Form.Field label="Workspace address" name="subdomain">
          <Form.InputGroup>
            <Form.InputGroup.Input autoCapitalize="none" placeholder="pickle" />
            <Form.InputGroup.Addon align="inline-end">.pickle.dev</Form.InputGroup.Addon>
          </Form.InputGroup>
        </Form.Field>
        <Form.Button>Create workspace</Form.Button>
        {subdomain ? <Text tone="muted">Created {subdomain}.pickle.dev.</Text> : null}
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
    </Story.Layout>
  ),
  tags: ['!autodocs'],
};
