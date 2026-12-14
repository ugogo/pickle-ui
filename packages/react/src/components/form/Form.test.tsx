import { zodResolver } from '@hookform/resolvers/zod';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod/v4';

import { Checkbox } from './Checkbox';
import { Form } from './Form';
import { InputGroup } from './InputGroup';
import { RadioGroup } from './RadioGroup';

type TestFormValues = {
  channel: string;
  email: string;
  message: string;
  productUpdates: boolean;
  role: string;
  terms: boolean;
};

const defaultValues: TestFormValues = {
  channel: 'email',
  email: '',
  message: '',
  productUpdates: false,
  role: 'designer',
  terms: false,
};

function TestForm({
  fieldErrors,
  onSubmit,
  withEmailError,
}: {
  fieldErrors?: Partial<Record<keyof TestFormValues, string>>;
  onSubmit: (values: TestFormValues) => void;
  withEmailError?: boolean;
}) {
  const form = useForm<TestFormValues>({ defaultValues });

  React.useEffect(() => {
    if (withEmailError) {
      form.setError('email', {
        message: 'Enter a valid email address.',
        type: 'manual',
      });
    }

    for (const [name, message] of Object.entries(fieldErrors ?? {}) as [
      keyof TestFormValues,
      string,
    ][]) {
      form.setError(name, {
        message,
        type: 'manual',
      });
    }
  }, [fieldErrors, form, withEmailError]);

  return (
    <Form form={form} onSubmit={onSubmit}>
      <Form.Field label="Email" name="email">
        <Form.Input autoComplete="email" />
      </Form.Field>

      <Form.Field label="Message" name="message">
        <Form.Textarea />
      </Form.Field>

      <Form.Field label="Role" name="role">
        <Form.Select>
          <Form.Select.Trigger>
            <Form.Select.Value placeholder="Select a role" />
          </Form.Select.Trigger>
          <Form.Select.Content>
            <Form.Select.Item value="designer">Designer</Form.Select.Item>
            <Form.Select.Item value="engineer">Engineer</Form.Select.Item>
          </Form.Select.Content>
        </Form.Select>
      </Form.Field>

      <Form.Field label="Notification channel" name="channel">
        <Form.RadioGroup>
          <Form.RadioGroup.Item label="Email" value="email" />
          <Form.RadioGroup.Item label="SMS" value="sms" />
        </Form.RadioGroup>
      </Form.Field>

      <Form.Field name="productUpdates">
        <Form.Switch label="Product updates" />
      </Form.Field>

      <Form.Field name="terms">
        <Form.Checkbox label="Accept terms" />
      </Form.Field>

      <Form.Button type="submit">Submit</Form.Button>
    </Form>
  );
}

const required = z.string().min(1, 'Required');
const requiredSchema = z.object({ email: required, message: required });

/** Two required fields, with the renders of the email one reported. */
function ProfiledForm({ onEmailRender }: { onEmailRender: () => void }) {
  const form = useForm({
    defaultValues: { email: '', message: '' },
    resolver: zodResolver(requiredSchema),
  });

  return (
    <Form form={form} onSubmit={vi.fn()}>
      <React.Profiler id="email" onRender={onEmailRender}>
        <Form.Field label="Email" name="email">
          <Form.Input />
        </Form.Field>
      </React.Profiler>

      <Form.Field label="Message" name="message">
        <Form.Input />
      </Form.Field>

      <button type="submit">Submit</button>
    </Form>
  );
}

describe('Form', () => {
  it('registers fields and submits React Hook Form values', async () => {
    const handleSubmit = vi.fn();
    render(<TestForm onSubmit={handleSubmit} />);

    fireEvent.change(screen.getByRole('textbox', { name: 'Email' }), {
      target: { value: 'ugo@example.com' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: 'Message' }), {
      target: { value: 'Hello' },
    });
    fireEvent.click(screen.getByRole('switch', { name: 'Product updates' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Accept terms' }));
    fireEvent.click(screen.getByRole('radio', { name: 'SMS' }));
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith(
        {
          channel: 'sms',
          email: 'ugo@example.com',
          message: 'Hello',
          productUpdates: true,
          role: 'designer',
          terms: true,
        },
        expect.anything(),
      );
    });
  });

  it('displays field errors from React Hook Form state', async () => {
    render(<TestForm onSubmit={vi.fn()} withEmailError />);

    expect(await screen.findByText('Enter a valid email address.')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute('aria-invalid', 'true');
  });

  it('re-renders a field only when its own error changes', async () => {
    const onEmailRender = vi.fn();
    render(<ProfiledForm onEmailRender={onEmailRender} />);
    const email = screen.getByLabelText('Email');
    const message = screen.getByLabelText('Message');

    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
    expect(await screen.findAllByText('Required')).toHaveLength(2);
    onEmailRender.mockClear();

    fireEvent.change(message, { target: { value: 'Hello' } });
    await waitFor(() => expect(message).not.toHaveAttribute('aria-invalid'));
    fireEvent.blur(message);
    expect(onEmailRender).not.toHaveBeenCalled();

    fireEvent.change(email, { target: { value: 'ugo@example.com' } });
    await waitFor(() => expect(screen.queryByText('Required')).toBeNull());
    expect(email).not.toHaveAttribute('aria-invalid');
    expect(onEmailRender).toHaveBeenCalled();
  });

  it('shows the errors of nested fields validated by their parent name', async () => {
    function AddressForm() {
      const form = useForm({
        defaultValues: { address: { street: '' } },
        resolver: zodResolver(z.object({ address: z.object({ street: required }) })),
      });

      return (
        <Form form={form} onSubmit={vi.fn()}>
          <Form.Field label="Street" name="address.street">
            <Form.Input />
          </Form.Field>
          <button onClick={() => void form.trigger('address')} type="button">
            Next
          </button>
        </Form>
      );
    }

    render(<AddressForm />);
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(await screen.findByText('Required')).toBeInTheDocument();
    expect(screen.getByLabelText('Street')).toHaveAttribute('aria-invalid', 'true');
  });

  describe('controlled controls with their own name', () => {
    const rules = {
      channel: required,
      city: required,
      role: required,
      terms: z.boolean().refine(Boolean),
      updates: z.boolean().refine(Boolean),
    };

    /** Each control stands alone, without a `Form.Field`, and validates on blur. */
    function BareForm() {
      const form = useForm({
        defaultValues: { channel: '', city: '', role: '', terms: false, updates: false },
        mode: 'onBlur',
        resolver: zodResolver(z.object(rules)),
      });

      return (
        <Form form={form} onSubmit={vi.fn()}>
          <Form.Autocomplete items={['Lisbon']} name="city">
            <Form.Autocomplete.Input aria-label="City" />
          </Form.Autocomplete>
          <Form.Select name="role">
            <Form.Select.Trigger aria-label="Role">
              <Form.Select.Value />
            </Form.Select.Trigger>
            <Form.Select.Content>
              <Form.Select.Item value="designer">Designer</Form.Select.Item>
            </Form.Select.Content>
          </Form.Select>
          <Form.Checkbox aria-label="Terms" name="terms" />
          <Form.Switch label="Updates" name="updates" />
          <Form.RadioGroup aria-label="Channel" name="channel">
            <Form.RadioGroup.Item label="Email" value="email" />
            <Form.RadioGroup.Item label="SMS" value="sms" />
          </Form.RadioGroup>
        </Form>
      );
    }

    it.each([
      ['combobox', 'City'],
      ['combobox', 'Role'],
      ['checkbox', 'Terms'],
      ['switch', 'Updates'],
    ])('validates the %s %s on blur', async (role, name) => {
      render(<BareForm />);
      const control = screen.getByRole(role, { name });

      fireEvent.focus(control);
      expect(control).not.toHaveAttribute('aria-invalid', 'true');
      fireEvent.blur(control);

      await waitFor(() => expect(control).toHaveAttribute('aria-invalid', 'true'));
    });

    it('validates a radio group once the focus leaves it', async () => {
      render(<BareForm />);
      const group = screen.getByRole('radiogroup', { name: 'Channel' });
      const [email, sms] = screen.getAllByRole('radio');

      fireEvent.blur(email, { relatedTarget: sms });
      await React.act(async () => {});
      expect(group).not.toHaveAttribute('aria-invalid', 'true');

      fireEvent.blur(sms);
      await waitFor(() => expect(group).toHaveAttribute('aria-invalid', 'true'));
    });

    it('does not validate a select when its list opens', async () => {
      render(<BareForm />);
      const trigger = screen.getByRole('combobox', { name: 'Role' });

      fireEvent.click(trigger);
      await screen.findByRole('option', { name: 'Designer' });
      fireEvent.blur(trigger);
      await React.act(async () => {});

      expect(trigger).not.toHaveAttribute('aria-invalid', 'true');
    });
  });

  it('marks controlled boolean fields invalid from React Hook Form state', async () => {
    render(
      <TestForm
        fieldErrors={{
          productUpdates: 'Choose a product update preference.',
          terms: 'Accept the terms to continue.',
        }}
        onSubmit={vi.fn()}
      />,
    );

    expect(await screen.findByText('Choose a product update preference.')).toBeInTheDocument();
    expect(screen.getByRole('switch', { name: 'Product updates' })).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    expect(screen.getByRole('checkbox', { name: 'Accept terms' })).toHaveAttribute(
      'aria-invalid',
      'true',
    );
  });

  describe('field label', () => {
    function LabelForm({ wrapped = false }: { wrapped?: boolean }) {
      const form = useForm({ defaultValues: { channel: 'email', email: '', role: 'designer' } });

      const select = (
        <Form.Select>
          <Form.Select.Trigger>
            <Form.Select.Value placeholder="Select a role" />
          </Form.Select.Trigger>
          <Form.Select.Content>
            <Form.Select.Item value="designer">Designer</Form.Select.Item>
          </Form.Select.Content>
        </Form.Select>
      );

      const radioGroup = (
        <Form.RadioGroup>
          <Form.RadioGroup.Item label="Email" value="email" />
        </Form.RadioGroup>
      );

      return (
        <Form form={form}>
          <Form.Field label="Email address" name="email">
            <Form.Input />
          </Form.Field>

          <Form.Field label="Role" name="role">
            {wrapped ? <div>{select}</div> : select}
          </Form.Field>

          <Form.Field label="Channel" name="channel">
            {wrapped ? <div>{radioGroup}</div> : radioGroup}
          </Form.Field>
        </Form>
      );
    }

    it.each([
      ['a direct child', false],
      ['wrapped in another element', true],
    ])('gives every control a native label that names it, %s', (_, wrapped) => {
      render(<LabelForm wrapped={wrapped} />);

      expect(screen.getByText('Email address').tagName).toBe('LABEL');
      expect(screen.getByText('Role').tagName).toBe('LABEL');
      expect(screen.getByText('Channel').tagName).toBe('LABEL');
      expect(screen.getByRole('textbox', { name: 'Email address' })).toBeInTheDocument();
      expect(screen.getByRole('combobox', { name: 'Role' })).toBeInTheDocument();
      expect(screen.getByRole('radiogroup', { name: 'Channel' })).toBeInTheDocument();
    });
  });

  describe('Form.InputGroup', () => {
    type NameFormValues = { firstName: string; lastName: string; website: string };

    function NameForm({
      errors = {},
      onSubmit,
    }: {
      errors?: Partial<NameFormValues>;
      onSubmit?: (values: NameFormValues) => void;
    }) {
      const form = useForm<NameFormValues>({
        defaultValues: { firstName: '', lastName: '', website: '' },
      });

      React.useEffect(() => {
        for (const [name, message] of Object.entries(errors) as [keyof NameFormValues, string][]) {
          form.setError(name, { message, type: 'manual' });
        }
      }, [errors, form]);

      return (
        <Form form={form} onSubmit={onSubmit}>
          <Form.Field label="Website" name="website">
            <Form.InputGroup>
              <InputGroup.Addon>https://</InputGroup.Addon>
              <Form.Input />
            </Form.InputGroup>
          </Form.Field>

          <Form.Field label="Full name">
            <Form.InputGroup>
              <Form.Input name="firstName" />
              <Form.Input aria-label="Last name" name="lastName" />
            </Form.InputGroup>
          </Form.Field>

          <Form.Button type="submit">Submit</Form.Button>
        </Form>
      );
    }

    it('gives the field label to the first input and leaves the others their own', () => {
      render(<NameForm />);

      expect(screen.getByRole('textbox', { name: 'Website' })).toHaveAttribute('name', 'website');
      expect(screen.getByRole('textbox', { name: 'Full name' })).toHaveAttribute(
        'name',
        'firstName',
      );
      expect(screen.getByRole('textbox', { name: 'Last name' })).toHaveAttribute(
        'name',
        'lastName',
      );
    });

    it('submits each input under its own name', async () => {
      const handleSubmit = vi.fn();
      render(<NameForm onSubmit={handleSubmit} />);

      fireEvent.change(screen.getByRole('textbox', { name: 'Full name' }), {
        target: { value: 'Ada' },
      });
      fireEvent.change(screen.getByRole('textbox', { name: 'Last name' }), {
        target: { value: 'Lovelace' },
      });
      fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

      await waitFor(() => {
        expect(handleSubmit).toHaveBeenCalledWith(
          { firstName: 'Ada', lastName: 'Lovelace', website: '' },
          expect.anything(),
        );
      });
    });

    it('marks the input invalid and describes it with the field error', async () => {
      render(<NameForm errors={{ website: 'Enter a URL.' }} />);

      expect(await screen.findByText('Enter a URL.')).toBeInTheDocument();

      const website = screen.getByRole('textbox', { name: 'Website' });

      expect(website).toHaveAttribute('aria-invalid', 'true');
      expect(website).toHaveAccessibleDescription('Enter a URL.');
    });

    it('marks only the input whose own name has an error', async () => {
      render(<NameForm errors={{ lastName: 'Enter a last name.' }} />);

      await waitFor(() => {
        expect(screen.getByRole('textbox', { name: 'Last name' })).toHaveAttribute(
          'aria-invalid',
          'true',
        );
      });
      expect(screen.getByRole('textbox', { name: 'Full name' })).not.toHaveAttribute(
        'aria-invalid',
      );
    });
  });

  describe('group fields', () => {
    type ListFormValues = {
      choices: string;
      list: string[];
      salt: boolean;
      sugar: boolean;
    };

    function ListForm({ withErrors }: { withErrors?: boolean }) {
      const form = useForm<ListFormValues>({
        defaultValues: { choices: '', list: [], salt: false, sugar: false },
      });

      React.useEffect(() => {
        if (withErrors) {
          form.setError('list', { message: 'Pick one.', type: 'manual' });
          form.setError('choices', { message: 'Choose.', type: 'manual' });
        }
      }, [form, withErrors]);

      return (
        <Form form={form} onSubmit={vi.fn()}>
          <Form.GroupField label="Grocery list" name="list">
            <div>
              {['Flour', 'Eggs'].map((name) => (
                <Form.GroupField.Item key={name}>
                  <Checkbox label={name} />
                </Form.GroupField.Item>
              ))}
              {(['salt', 'sugar'] as const).map((name) => (
                <Form.GroupField.Item key={name}>
                  <Form.Checkbox label={name} name={name} />
                </Form.GroupField.Item>
              ))}
            </div>
          </Form.GroupField>

          <Form.GroupField label="Choices" name="choices">
            {['Butter or margarine', 'Milk or cream'].map((name) => (
              <Form.GroupField.Item key={name}>
                <RadioGroup aria-label={name}>
                  <RadioGroup.Item label="First" value="first" />
                  <RadioGroup.Item label="Second" value="second" />
                </RadioGroup>
              </Form.GroupField.Item>
            ))}
          </Form.GroupField>
        </Form>
      );
    }

    it('names the list as a group and each row by its own label', () => {
      render(<ListForm />);

      const group = screen.getByRole('group', { name: 'Grocery list' });

      expect(group).toHaveAttribute('data-slot', 'group-field');
      const checkboxes = ['Flour', 'Eggs', 'salt', 'sugar'].map((name) =>
        within(group).getByRole('checkbox', { name }),
      );
      const ids = checkboxes.map((checkbox) => checkbox.id);

      expect(ids.every(Boolean)).toBe(true);
      expect(new Set(ids).size).toBe(ids.length);
    });

    it('keeps the aria-label of each radio group', () => {
      render(<ListForm />);

      const group = screen.getByRole('group', { name: 'Choices' });

      for (const name of ['Butter or margarine', 'Milk or cream']) {
        expect(within(group).getByRole('radiogroup', { name })).toBeInTheDocument();
      }
    });

    it('submits the text of inputs in its items under their own names', async () => {
      const handleSubmit = vi.fn();

      function ContactForm() {
        const form = useForm({ defaultValues: { contact: '', email: '', phone: '' } });

        return (
          <Form form={form} onSubmit={handleSubmit}>
            <Form.GroupField label="Contact" name="contact">
              <Form.GroupField.Item>
                <Form.Input aria-label="Email" name="email" />
              </Form.GroupField.Item>
              <Form.GroupField.Item>
                <Form.Input aria-label="Phone" name="phone" />
              </Form.GroupField.Item>
            </Form.GroupField>
            <Form.Button type="submit">Submit</Form.Button>
          </Form>
        );
      }

      render(<ContactForm />);
      fireEvent.change(screen.getByRole('textbox', { name: 'Email' }), {
        target: { value: 'ada@example.com' },
      });
      fireEvent.change(screen.getByRole('textbox', { name: 'Phone' }), {
        target: { value: '555' },
      });
      fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

      await waitFor(() => {
        expect(handleSubmit).toHaveBeenCalledWith(
          { contact: '', email: 'ada@example.com', phone: '555' },
          expect.anything(),
        );
      });
    });

    it('describes the rows with the field error', async () => {
      render(<ListForm withErrors />);

      expect(await screen.findByText('Pick one.')).toBeInTheDocument();
      expect(screen.getByRole('checkbox', { name: 'Flour' })).toHaveAccessibleDescription(
        'Pick one.',
      );
      expect(screen.getByRole('radiogroup', { name: 'Milk or cream' })).toHaveAccessibleDescription(
        'Choose.',
      );
    });
  });

  describe('field state', () => {
    it('describes the control with the description and the error together', () => {
      function DescribedForm() {
        const form = useForm({ defaultValues: { username: '' } });

        return (
          <Form form={form}>
            <Form.Field
              description="Shown in your profile URL."
              error="This username is taken."
              label="Username"
              name="username"
            >
              <Form.Input />
            </Form.Field>
          </Form>
        );
      }

      render(<DescribedForm />);

      const input = screen.getByRole('textbox', { name: 'Username' });

      expect(input).toHaveAttribute('aria-invalid', 'true');
      expect(input).toHaveAccessibleDescription(
        'Shown in your profile URL. This username is taken.',
      );
    });

    it('marks the radios invalid from the field error', async () => {
      render(<TestForm fieldErrors={{ channel: 'Choose a channel.' }} onSubmit={vi.fn()} />);

      expect(await screen.findByText('Choose a channel.')).toBeInTheDocument();

      for (const radio of screen.getAllByRole('radio')) {
        expect(radio).toHaveAttribute('aria-invalid', 'true');
      }
    });

    it('marks a textarea invalid from the error prop', () => {
      function MessageForm() {
        const form = useForm({ defaultValues: { message: '' } });

        return (
          <Form form={form}>
            <Form.Field error="Too short." label="Message" name="message">
              <Form.Textarea />
            </Form.Field>
          </Form>
        );
      }

      render(<MessageForm />);

      expect(screen.getByRole('textbox', { name: 'Message' })).toHaveAttribute(
        'aria-invalid',
        'true',
      );
    });

    it('describes a textarea with the field and disables it with the field', () => {
      function MessageForm() {
        const form = useForm({ defaultValues: { message: '' } });

        return (
          <Form form={form}>
            <Form.Field description="Plain text only." disabled label="Message" name="message">
              <Form.Textarea />
            </Form.Field>
          </Form>
        );
      }

      render(<MessageForm />);

      const textarea = screen.getByRole('textbox', { name: 'Message' });

      expect(textarea).toHaveAccessibleDescription('Plain text only.');
      expect(textarea).toBeDisabled();
    });

    it('names a checkbox and a switch in a labelled field after their own label', () => {
      function ToggleForm() {
        const form = useForm({ defaultValues: { emails: false, terms: false } });

        return (
          <Form form={form}>
            <Form.Field label="Terms" name="terms">
              <Form.Checkbox label="I accept" />
            </Form.Field>
            <Form.Field label="Notifications" name="emails">
              <Form.Switch label="Email me" />
            </Form.Field>
          </Form>
        );
      }

      render(<ToggleForm />);

      expect(screen.getByRole('checkbox', { name: 'I accept' })).toBeInTheDocument();
      expect(screen.getByRole('switch', { name: 'Email me' })).toBeInTheDocument();
    });

    it('gives each radio in a field an id of its own, so a label can point to it', () => {
      function ChannelForm() {
        const form = useForm({ defaultValues: { channel: '' } });

        return (
          <Form form={form}>
            <Form.Field label="Channel" name="channel">
              <Form.RadioGroup>
                <Form.RadioGroup.Item id="channel-email" value="email" />
                <label htmlFor="channel-email">Email</label>
                <Form.RadioGroup.Item id="channel-sms" value="sms" />
                <label htmlFor="channel-sms">SMS</label>
              </Form.RadioGroup>
            </Form.Field>
          </Form>
        );
      }

      render(<ChannelForm />);
      fireEvent.click(screen.getByText('SMS'));

      expect(screen.getByRole('radio', { name: 'SMS' })).toBeChecked();
      expect(screen.getByRole('radio', { name: 'Email' })).not.toBeChecked();
    });

    it('keeps the id set on the control and points the label to it', () => {
      function IdForm() {
        const form = useForm({ defaultValues: { email: '' } });

        return (
          <Form form={form}>
            <Form.Field label="Email" name="email">
              <Form.Input id="signup-email" />
            </Form.Field>
          </Form>
        );
      }

      render(<IdForm />);

      expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute('id', 'signup-email');
    });

    it('renders Form.Input on the element passed to render, under its own name', () => {
      const customRef = React.createRef<HTMLInputElement>();

      function RenderForm() {
        const form = useForm({ defaultValues: { email: 'ada@example.com' } });

        return (
          <Form form={form}>
            <Form.Field label="Email" name="email">
              <Form.Input render={<input data-testid="custom" ref={customRef} />} />
            </Form.Field>
          </Form>
        );
      }

      render(<RenderForm />);

      expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute('name', 'email');
      expect(screen.getByTestId('custom')).toHaveAttribute('data-slot', 'input');
      // React Hook Form's ref still reached the input: it filled in the default value.
      expect(customRef.current).toHaveValue('ada@example.com');
    });

    it('points the label to a control that Base UI does not register', () => {
      function CustomForm() {
        const form = useForm({ defaultValues: { code: '', note: '' } });

        return (
          <Form form={form}>
            <Form.Field controlId="invite-code" label="Code" name="code">
              <input id="invite-code" {...form.register('code')} />
            </Form.Field>
            <Form.Field label="Note" name="note">
              <Form.Input nativeInput />
            </Form.Field>
          </Form>
        );
      }

      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

      render(<CustomForm />);

      expect(consoleError).not.toHaveBeenCalled();
      consoleError.mockRestore();

      expect(screen.getByRole('textbox', { name: 'Code' })).toHaveAttribute('id', 'invite-code');
      expect(screen.getByRole('textbox', { name: 'Note' })).toBeInTheDocument();
    });

    it('disables every control of a disabled form', () => {
      function DisabledForm() {
        const form = useForm({ defaultValues, disabled: true });

        return (
          <Form form={form}>
            <Form.Field label="Notification channel" name="channel">
              <Form.RadioGroup>
                <Form.RadioGroup.Item label="Email" value="email" />
              </Form.RadioGroup>
            </Form.Field>
            <Form.Field label="Role" name="role">
              <Form.Select>
                <Form.Select.Trigger>
                  <Form.Select.Value />
                </Form.Select.Trigger>
              </Form.Select>
            </Form.Field>
            <Form.Field label="City" name="email">
              <Form.Autocomplete items={['Lisbon']}>
                <Form.Autocomplete.Input />
              </Form.Autocomplete>
            </Form.Field>
            <Form.Checkbox label="Accept terms" name="terms" />
            <Form.Switch label="Product updates" name="productUpdates" />
          </Form>
        );
      }

      render(<DisabledForm />);

      for (const [role, name] of [
        ['radio', 'Email'],
        ['combobox', 'Role'],
        ['combobox', 'City'],
        ['checkbox', 'Accept terms'],
        ['switch', 'Product updates'],
      ] as const) {
        expect(screen.getByRole(role, { name })).toHaveAttribute('data-disabled');
      }
    });

    it('disables the fields nested in a disabled group field', () => {
      function NestedForm() {
        const form = useForm({ defaultValues: { address: '', city: '' } });

        return (
          <Form form={form}>
            <Form.GroupField disabled label="Address" name="address">
              <Form.Field label="City" name="city">
                <Form.Input />
              </Form.Field>
            </Form.GroupField>
          </Form>
        );
      }

      render(<NestedForm />);

      expect(screen.getByRole('textbox', { name: 'City' })).toBeDisabled();
    });
  });

  describe('Form.CheckboxGroup', () => {
    function FrameworkForm({ onSubmit }: { onSubmit: (values: { frameworks: string[] }) => void }) {
      const form = useForm<{ frameworks: string[] }>({ defaultValues: { frameworks: ['next'] } });

      return (
        <Form form={form} onSubmit={onSubmit}>
          <Form.Field description="Pick any." label="Frameworks" name="frameworks">
            <Form.CheckboxGroup>
              <Checkbox label="Next.js" value="next" />
              <Checkbox label="Vite" value="vite" />
            </Form.CheckboxGroup>
          </Form.Field>
          <button
            onClick={() => form.setError('frameworks', { message: 'Pick two.' })}
            type="button"
          >
            Fail
          </button>
          <button onClick={() => form.setFocus('frameworks')} type="button">
            Focus
          </button>
          <Form.Button type="submit">Submit</Form.Button>
        </Form>
      );
    }

    it('names the group with the field label and each checkbox with its own', () => {
      render(<FrameworkForm onSubmit={vi.fn()} />);

      const group = screen.getByRole('group', { name: 'Frameworks' });

      expect(group).toHaveAccessibleDescription('Pick any.');
      expect(within(group).getByRole('checkbox', { name: 'Next.js' })).toBeChecked();
      expect(within(group).getByRole('checkbox', { name: 'Vite' })).not.toBeChecked();
    });

    it('submits the checked values as an array', async () => {
      const handleSubmit = vi.fn();
      render(<FrameworkForm onSubmit={handleSubmit} />);

      fireEvent.click(screen.getByRole('checkbox', { name: 'Vite' }));
      fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

      await waitFor(() => {
        expect(handleSubmit).toHaveBeenCalledWith(
          { frameworks: ['next', 'vite'] },
          expect.anything(),
        );
      });
    });

    it('takes the error and the focus from React Hook Form', async () => {
      render(<FrameworkForm onSubmit={vi.fn()} />);

      fireEvent.click(screen.getByRole('button', { name: 'Fail' }));
      expect(await screen.findByText('Pick two.')).toBeInTheDocument();
      expect(screen.getByRole('checkbox', { name: 'Vite' })).toHaveAttribute(
        'aria-invalid',
        'true',
      );

      fireEvent.click(screen.getByRole('button', { name: 'Focus' }));
      await waitFor(() => expect(screen.getByRole('checkbox', { name: 'Next.js' })).toHaveFocus());
    });
  });

  describe('Form.Autocomplete', () => {
    function CityForm({ onSubmit }: { onSubmit: (values: { city: string }) => void }) {
      const form = useForm<{ city: string }>({ defaultValues: { city: '' } });

      return (
        <Form form={form} onSubmit={onSubmit}>
          <Form.Field label="City" name="city">
            <Form.Autocomplete items={['Lisbon', 'Paris']}>
              <Form.Autocomplete.Input />
              <Form.Autocomplete.Content>
                <Form.Autocomplete.List>
                  {(city: string) => (
                    <Form.Autocomplete.Item key={city} value={city}>
                      {city}
                    </Form.Autocomplete.Item>
                  )}
                </Form.Autocomplete.List>
              </Form.Autocomplete.Content>
            </Form.Autocomplete>
          </Form.Field>
          <button onClick={() => form.setError('city', { message: 'Enter a city.' })} type="button">
            Fail
          </button>
          <button onClick={() => form.setFocus('city')} type="button">
            Focus
          </button>
          <Form.Button type="submit">Submit</Form.Button>
        </Form>
      );
    }

    function type(text: string) {
      const input = screen.getByRole('combobox', { name: 'City' });
      fireEvent.focus(input);
      fireEvent.input(input, { inputType: 'insertText', target: { value: text } });
    }

    it('submits a picked suggestion', async () => {
      const handleSubmit = vi.fn();
      render(<CityForm onSubmit={handleSubmit} />);

      type('Par');
      fireEvent.click(screen.getByRole('option', { name: 'Paris' }));
      fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

      await waitFor(() => {
        expect(handleSubmit).toHaveBeenCalledWith({ city: 'Paris' }, expect.anything());
      });
    });

    it('submits text that matches no suggestion', async () => {
      const handleSubmit = vi.fn();
      render(<CityForm onSubmit={handleSubmit} />);

      type('Rennes');
      // Enter closes the popup, which hides the rest of the page from assistive tech.
      fireEvent.keyDown(screen.getByRole('combobox', { name: 'City' }), { key: 'Enter' });
      fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

      await waitFor(() => {
        expect(handleSubmit).toHaveBeenCalledWith({ city: 'Rennes' }, expect.anything());
      });
    });

    it('takes the error and the focus from React Hook Form', async () => {
      render(<CityForm onSubmit={vi.fn()} />);
      const input = screen.getByRole('combobox', { name: 'City' });

      fireEvent.click(screen.getByRole('button', { name: 'Fail' }));
      expect(await screen.findByText('Enter a city.')).toBeInTheDocument();
      expect(input).toHaveAttribute('aria-invalid', 'true');

      fireEvent.click(screen.getByRole('button', { name: 'Focus' }));
      await waitFor(() => expect(input).toHaveFocus());
    });
  });
});
