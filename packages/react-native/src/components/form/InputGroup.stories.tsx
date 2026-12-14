import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import { IconEye, IconEyeOff, IconSearch } from '@tabler/icons-react-native';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { useColorToken } from '../../hooks/useColorToken';
import { type ComponentMatrixCellProps, Story } from '../helpers/Story';
import { Text } from '../Text';
import { YStack } from '../YStack';
import { Form } from './Form';
import { InputGroup } from './InputGroup';

const meta = {
  component: InputGroup,
  title: 'components/Form/InputGroup',
} satisfies Meta<typeof InputGroup>;

export default meta;
type StoryDefinition = StoryObj<typeof meta>;

const STATE_COLUMNS = [
  { key: 'default', label: 'Default' },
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
  { description: 'Leading text addon', key: 'currency', label: 'Currency' },
  { description: 'Trailing text addon', key: 'domain', label: 'Domain' },
];

/** Icons don't inherit a color on native: pass it with `useColorToken`. */
function InputGroupMatrixCell({ column, row }: ComponentMatrixCellProps) {
  const inputProps = {
    disabled: column.key === 'disabled',
    invalid: column.key === 'invalid',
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

  if (row.key === 'currency') {
    return (
      <InputGroup>
        <InputGroup.Addon>$</InputGroup.Addon>
        <InputGroup.Input
          accessibilityLabel="Amount in USD"
          defaultValue="1200"
          inputMode="decimal"
          {...inputProps}
        />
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

function PasswordInputGroupCell({ disabled, invalid }: { disabled: boolean; invalid: boolean }) {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <InputGroup>
      <InputGroup.Input
        accessibilityLabel="Password with toggle visibility"
        disabled={disabled}
        invalid={invalid}
        placeholder="Enter your password"
        secureTextEntry={!showPassword}
      />
      <InputGroup.Button
        accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
        disabled={disabled}
        onPress={() => setShowPassword((visible) => !visible)}
      >
        <Story.Icon icon={showPassword ? IconEyeOff : IconEye} />
      </InputGroup.Button>
    </InputGroup>
  );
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

/** `InputGroup.Button` sits at the end; an icon alone needs an `accessibilityLabel`. */
export const WithButton: StoryDefinition = {
  render: () => {
    const [visible, setVisible] = React.useState(false);
    const color = useColorToken('foreground');
    const Icon = visible ? IconEyeOff : IconEye;

    return (
      <InputGroup className="max-w-sm">
        <InputGroup.Input
          accessibilityLabel="Password"
          autoComplete="current-password"
          placeholder="Enter your password"
          secureTextEntry={!visible}
        />
        <InputGroup.Button
          accessibilityLabel={visible ? 'Hide password' : 'Show password'}
          onPress={() => setVisible(!visible)}
        >
          <Icon color={color} size={16} strokeWidth={2} />
        </InputGroup.Button>
      </InputGroup>
    );
  },
};

/** `InputGroup.Input` takes the state props; a text addon is written as a string. */
export const Controlled: StoryDefinition = {
  render: () => {
    const [amount, setAmount] = React.useState('1200');

    return (
      <YStack className="max-w-sm" gap={2}>
        <InputGroup>
          <InputGroup.Addon>$</InputGroup.Addon>
          <InputGroup.Input
            accessibilityLabel="Amount in USD"
            inputMode="decimal"
            onChangeText={setAmount}
            value={amount}
          />
        </InputGroup>
        <Text tone="muted">Monthly budget: ${amount || '0'}</Text>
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

export const All: StoryDefinition = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Story.Layout className="max-w-6xl" title="InputGroup">
      <Story.Section title="Patterns and states">
        <Story.Matrix
          Cell={InputGroupMatrixCell}
          cellClassName="items-stretch"
          columns={STATE_COLUMNS}
          rows={PATTERN_ROWS}
        />
      </Story.Section>
    </Story.Layout>
  ),
};

// Below `All`: the cells draw with `Story.Icon`, which only `All` may use.
