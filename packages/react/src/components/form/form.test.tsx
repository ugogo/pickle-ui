import { zodResolver } from '@hookform/resolvers/zod';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import * as React from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod/v4';

import { Toggle } from '../toggle';
import { Checkbox } from './checkbox';
import { Form } from './form';
import { RadioGroup } from './radio-group';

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
}: {
  fieldErrors?: Partial<Record<keyof TestFormValues, string>>;
  onSubmit: (values: TestFormValues) => void;
}) {
  const form = useForm<TestFormValues>({ defaultValues });

  React.useEffect(() => {
    for (const [name, message] of Object.entries(fieldErrors ?? {}) as [
      keyof TestFormValues,
      string,
    ][]) {
      form.setError(name, {
        message,
        type: 'manual',
      });
    }
  }, [fieldErrors, form]);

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

    const role = screen.getByRole('combobox', { name: 'Role' });
    expect(role).toHaveTextContent('Designer');
    fireEvent.click(role);
    const engineer = await screen.findByRole('option', { name: 'Engineer' });
    fireEvent.pointerDown(engineer, { pointerType: 'mouse' });
    fireEvent.click(engineer);

    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith(
        {
          channel: 'sms',
          email: 'ugo@example.com',
          message: 'Hello',
          productUpdates: true,
          role: 'engineer',
          terms: true,
        },
        expect.anything(),
      );
    });
  });

  it.each([
    ['Form.Input', Form.Input],
    ['Form.Textarea', Form.Textarea],
    ['Form.InputGroup.Input', Form.InputGroup.Input],
  ] as [string, React.ElementType][])(
    'runs the handlers and fills the ref passed to %s',
    async (_, Control) => {
      const onBlur = vi.fn();
      const onChange = vi.fn();
      const onSubmit = vi.fn();
      const ref = React.createRef<HTMLElement>();

      function NoteForm() {
        const form = useForm({ defaultValues: { note: 'Hi' } });

        return (
          <Form form={form} onSubmit={onSubmit}>
            <Control aria-label="Note" name="note" onBlur={onBlur} onChange={onChange} ref={ref} />
            <output>{form.formState.touchedFields.note ? 'Touched' : null}</output>
            <button type="submit">Submit</button>
          </Form>
        );
      }

      render(<NoteForm />);
      const note = screen.getByRole('textbox', { name: 'Note' });

      expect(ref.current).toBe(note);
      expect(note).toHaveValue('Hi');

      fireEvent.change(note, { target: { value: 'Hello' } });
      fireEvent.blur(note);
      expect(onChange).toHaveBeenCalledOnce();
      expect(onBlur).toHaveBeenCalledOnce();
      expect(await screen.findByText('Touched')).toBeInTheDocument();

      fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
      await waitFor(() => expect(onSubmit).toHaveBeenCalled());
      expect(onSubmit.mock.calls[0][0]).toEqual({ note: 'Hello' });
    },
  );

  it('fills the inputRef passed to a control, and still focuses it from the form', async () => {
    const refs = {
      channel: React.createRef<HTMLInputElement>(),
      city: React.createRef<HTMLInputElement>(),
      role: React.createRef<HTMLInputElement>(),
      terms: React.createRef<HTMLInputElement>(),
      updates: React.createRef<HTMLInputElement>(),
    };

    function RefForm() {
      const form = useForm({
        defaultValues: { channel: '', city: '', role: '', terms: false, updates: false },
      });

      return (
        <Form form={form}>
          <Form.RadioGroup aria-label="Channel" inputRef={refs.channel} name="channel">
            <Form.RadioGroup.Item label="Email" value="email" />
          </Form.RadioGroup>
          <Form.Autocomplete inputRef={refs.city} items={['Lisbon']} name="city">
            <Form.Autocomplete.Input aria-label="City" />
          </Form.Autocomplete>
          <Form.Select inputRef={refs.role} name="role">
            <Form.Select.Trigger aria-label="Role" />
          </Form.Select>
          <Form.Checkbox inputRef={refs.terms} label="Terms" name="terms" />
          <Form.Switch inputRef={refs.updates} label="Updates" name="updates" />
          <button onClick={() => form.setFocus('terms')} type="button">
            Focus
          </button>
        </Form>
      );
    }

    render(<RefForm />);

    for (const ref of Object.values(refs)) {
      expect(ref.current).toBeInstanceOf(HTMLInputElement);
    }

    fireEvent.click(screen.getByRole('button', { name: 'Focus' }));
    await waitFor(() => expect(screen.getByRole('checkbox', { name: 'Terms' })).toHaveFocus());
  });

  it('shows a value set later in a form without default values', async () => {
    type Values = { channel: string; plan: string; role: string; tags: string[] };

    function LoadedForm() {
      const form = useForm<Values>();

      return (
        <Form form={form}>
          <Form.RadioGroup aria-label="Channel" name="channel">
            <Form.RadioGroup.Item label="Email" value="email" />
          </Form.RadioGroup>
          <Form.RadioCards aria-label="Plan" name="plan">
            <Form.RadioCards.Item value="solo">Solo</Form.RadioCards.Item>
          </Form.RadioCards>
          <Form.Select items={{ designer: 'Designer' }} name="role">
            <Form.Select.Trigger aria-label="Role">
              <Form.Select.Value placeholder="Select a role" />
            </Form.Select.Trigger>
          </Form.Select>
          <Form.Select items={{ new: 'New', old: 'Old' }} multiple name="tags">
            <Form.Select.Trigger aria-label="Tags">
              <Form.Select.Value placeholder="Select tags" />
            </Form.Select.Trigger>
          </Form.Select>
          <button
            onClick={() =>
              form.reset({ channel: 'email', plan: 'solo', role: 'designer', tags: ['new', 'old'] })
            }
            type="button"
          >
            Load
          </button>
        </Form>
      );
    }

    render(<LoadedForm />);
    expect(screen.getByRole('combobox', { name: 'Role' })).toHaveTextContent('Select a role');
    expect(screen.getByRole('combobox', { name: 'Tags' })).toHaveTextContent('Select tags');

    fireEvent.click(screen.getByRole('button', { name: 'Load' }));

    await waitFor(() => expect(screen.getByRole('radio', { name: 'Email' })).toBeChecked());
    expect(screen.getByRole('radio', { name: 'Solo' })).toBeChecked();
    expect(screen.getByRole('combobox', { name: 'Role' })).toHaveTextContent('Designer');
    expect(screen.getByRole('combobox', { name: 'Tags' })).toHaveTextContent('New, Old');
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

    it('marks the items of a group invalid with it', async () => {
      const names = ['cards', 'checkboxes', 'radios', 'plans'] as const;

      function GroupsForm() {
        const form = useForm({
          defaultValues: { cards: [], checkboxes: [], plans: '', radios: '' },
        });

        return (
          <Form form={form}>
            <Form.CheckboxGroup aria-label="Checkboxes" name="checkboxes">
              <Checkbox label="Vite" value="vite" />
            </Form.CheckboxGroup>
            <Form.CheckboxCards aria-label="Cards" name="cards">
              <Form.CheckboxCards.Item value="cheese">Cheese</Form.CheckboxCards.Item>
            </Form.CheckboxCards>
            <Form.RadioGroup aria-label="Radios" name="radios">
              <Form.RadioGroup.Item label="Email" value="email" />
            </Form.RadioGroup>
            <Form.RadioCards aria-label="Plans" name="plans">
              <Form.RadioCards.Item value="solo">Solo</Form.RadioCards.Item>
            </Form.RadioCards>
            <button
              onClick={() => {
                for (const name of names) {
                  form.setError(name, { message: 'Pick one.' });
                }
              }}
              type="button"
            >
              Fail
            </button>
          </Form>
        );
      }

      render(<GroupsForm />);
      const items = [...screen.getAllByRole('checkbox'), ...screen.getAllByRole('radio')];

      expect(items).toHaveLength(4);

      for (const item of items) {
        expect(item).not.toHaveAttribute('aria-invalid');
      }

      fireEvent.click(screen.getByRole('button', { name: 'Fail' }));
      await waitFor(() => expect(items[0]).toHaveAttribute('aria-invalid', 'true'));

      for (const item of items) {
        expect(item).toHaveAttribute('aria-invalid', 'true');
      }

      expect(screen.getByRole('group', { name: 'Checkboxes' })).toBeInTheDocument();
      expect(screen.getByRole('radiogroup', { name: 'Plans' })).toBeInTheDocument();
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

  describe('field label', () => {
    it('gives every control a native label that names it', () => {
      function LabelForm() {
        const form = useForm({ defaultValues: { channel: 'email', email: '', role: 'designer' } });

        return (
          <Form form={form}>
            <Form.Field label="Email address" name="email">
              <Form.Input />
            </Form.Field>

            <Form.Field label="Role" name="role">
              <Form.Select>
                <Form.Select.Trigger>
                  <Form.Select.Value placeholder="Select a role" />
                </Form.Select.Trigger>
                <Form.Select.Content>
                  <Form.Select.Item value="designer">Designer</Form.Select.Item>
                </Form.Select.Content>
              </Form.Select>
            </Form.Field>

            <Form.Field label="Channel" name="channel">
              <Form.RadioGroup>
                <Form.RadioGroup.Item label="Email" value="email" />
              </Form.RadioGroup>
            </Form.Field>
          </Form>
        );
      }

      render(<LabelForm />);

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
              <Form.InputGroup.Addon>https://</Form.InputGroup.Addon>
              <Form.InputGroup.Input />
            </Form.InputGroup>
          </Form.Field>

          <Form.Fieldset legend="Full name">
            <Form.InputGroup>
              <Form.InputGroup.Input aria-label="First name" name="firstName" />
              <Form.InputGroup.Input aria-label="Last name" name="lastName" />
            </Form.InputGroup>
          </Form.Fieldset>

          <Form.Button type="submit">Submit</Form.Button>
        </Form>
      );
    }

    it('submits each input under its own name', async () => {
      const handleSubmit = vi.fn();
      render(<NameForm onSubmit={handleSubmit} />);

      fireEvent.change(screen.getByRole('textbox', { name: 'First name' }), {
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
      expect(screen.getByRole('textbox', { name: 'First name' })).not.toHaveAttribute(
        'aria-invalid',
      );
    });
  });

  it('takes no value of its own on a bound control', () => {
    const props = [
      // @ts-expect-error the form holds it
      <Form.Autocomplete key="autocomplete" value="a" />,
      // @ts-expect-error the form holds it
      <Form.Checkbox checked key="checkbox" />,
      // @ts-expect-error the form holds it
      <Form.CheckboxGroup key="checkbox-group" value={['a']} />,
      // @ts-expect-error the form holds it
      <Form.Input key="input" value="a" />,
      // @ts-expect-error the form holds it
      <Form.InputGroup.Input key="group" value="a" />,
      // @ts-expect-error the form holds it
      <Form.RadioCards key="radio-cards" value="a" />,
      // @ts-expect-error the form holds it
      <Form.Select key="select" value="a" />,
      // The value a checked switch submits, not its state.
      <Form.Switch key="switch" value="yes" />,
      // @ts-expect-error the form holds it
      <Form.ToggleGroup key="toggle-group" value={['a']} />,
    ];

    expect(props).toHaveLength(9);
  });

  describe('Form.Fieldset', () => {
    type ListFormValues = {
      choices: string;
      list: string[];
      salt: boolean;
      sugar: boolean;
    };

    function ListForm({ disabled, withErrors }: { disabled?: boolean; withErrors?: boolean }) {
      const form = useForm<ListFormValues>({
        defaultValues: { choices: '', list: [], salt: false, sugar: false },
      });

      React.useEffect(() => {
        if (withErrors) {
          form.setError('list', { message: 'Pick one.', type: 'manual' });
        }
      }, [form, withErrors]);

      return (
        <Form form={form} onSubmit={vi.fn()}>
          <Form.Fieldset
            description="For the week."
            disabled={disabled}
            legend="Grocery list"
            name="list"
          >
            <div>
              {['Flour', 'Eggs'].map((name) => (
                <Checkbox key={name} label={name} />
              ))}
              {(['salt', 'sugar'] as const).map((name) => (
                <Form.Checkbox key={name} label={name} name={name} />
              ))}
            </div>
          </Form.Fieldset>

          <Form.Fieldset disabled={disabled} legend="Choices" name="choices">
            {['Butter or margarine', 'Milk or cream'].map((name) => (
              <RadioGroup aria-label={name} key={name}>
                <RadioGroup.Item label="First" value="first" />
                <RadioGroup.Item label="Second" value="second" />
              </RadioGroup>
            ))}
          </Form.Fieldset>
        </Form>
      );
    }

    it('names the group by its legend and each row by its own label', () => {
      render(<ListForm />);

      const group = screen.getByRole('group', { name: 'Grocery list' });

      expect(group).toHaveAttribute('data-slot', 'form-fieldset');
      const ids = ['Flour', 'Eggs', 'salt', 'sugar'].map(
        (name) => within(group).getByRole('checkbox', { name }).id,
      );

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

    it('describes the group with its description and the error of its name', async () => {
      render(<ListForm withErrors />);

      expect(await screen.findByText('Pick one.')).toBeInTheDocument();
      expect(screen.getByRole('group', { name: 'Grocery list' })).toHaveAccessibleDescription(
        'For the week. Pick one.',
      );
      expect(screen.getByRole('group', { name: 'Choices' })).not.toHaveAccessibleDescription();
    });

    it('shows its error and the ones of its fields in live regions that wait for them', () => {
      function ContactForm({ error }: { error?: string }) {
        const form = useForm({ defaultValues: { email: '' } });

        return (
          <Form form={form}>
            <Form.Fieldset error={error} legend="Contact">
              <Form.Field error={error} label="Email" name="email">
                <Form.Input />
              </Form.Field>
            </Form.Fieldset>
          </Form>
        );
      }

      const { container, rerender } = render(<ContactForm />);
      const [fieldRegion, fieldsetRegion] = container.querySelectorAll('[aria-live=polite]');

      expect(fieldRegion).toBeEmptyDOMElement();
      expect(fieldsetRegion).toBeEmptyDOMElement();

      rerender(<ContactForm error="Taken" />);

      expect(fieldRegion).toHaveTextContent('Taken');
      expect(fieldRegion.firstChild).toHaveAttribute('data-slot', 'form-error');
      expect(fieldsetRegion).toHaveTextContent('Taken');
      expect(fieldsetRegion.firstChild).toHaveAttribute('data-slot', 'form-fieldset-error');
    });

    it('shows the own error of an array whose rows are registered', async () => {
      function RowsForm() {
        const form = useForm({
          defaultValues: { rows: [{ name: 'Flour' }] },
          resolver: zodResolver(
            z.object({ rows: z.array(z.object({ name: required })).min(2, 'Add two.') }),
          ),
        });

        const { fields } = useFieldArray({ control: form.control, name: 'rows' });

        return (
          <Form form={form} onSubmit={vi.fn()}>
            <Form.Fieldset legend="Rows" name="rows">
              {fields.map((row, index) => (
                <Form.Input aria-label="Row" key={row.id} name={`rows.${index}.name`} />
              ))}
            </Form.Fieldset>
            <button type="submit">Submit</button>
          </Form>
        );
      }

      render(<RowsForm />);
      fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

      expect(await screen.findByText('Add two.')).toBeInTheDocument();
    });

    it('disables the form controls and the radios in it', () => {
      render(<ListForm disabled />);

      expect(screen.getByRole('checkbox', { name: 'salt' })).toHaveAttribute('data-disabled');

      for (const radio of screen.getAllByRole('radio')) {
        expect(radio).toHaveAttribute('data-disabled');
      }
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

    it.each([false, ''])('shows the form error when the error prop is %o', async (error) => {
      function EmailForm() {
        const form = useForm({ defaultValues: { email: '' } });

        return (
          <Form form={form}>
            <Form.Field error={error} label="Email" name="email">
              <Form.Input />
            </Form.Field>
            <button onClick={() => form.setError('email', { message: 'Required' })} type="button">
              Fail
            </button>
          </Form>
        );
      }

      render(<EmailForm />);
      fireEvent.click(screen.getByRole('button', { name: 'Fail' }));

      expect(await screen.findByText('Required')).toBeInTheDocument();
    });

    it('marks a textarea invalid from the form error of its own name', async () => {
      function MessageForm() {
        const form = useForm({ defaultValues: { message: '' } });

        return (
          <Form form={form}>
            <Form.Textarea aria-label="Message" name="message" />
            <button onClick={() => form.setError('message', { message: 'Required' })} type="button">
              Fail
            </button>
          </Form>
        );
      }

      render(<MessageForm />);
      const textarea = screen.getByRole('textbox', { name: 'Message' });

      expect(textarea).not.toHaveAttribute('aria-invalid');
      fireEvent.click(screen.getByRole('button', { name: 'Fail' }));
      await waitFor(() => expect(textarea).toHaveAttribute('aria-invalid', 'true'));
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

    it('gives each radio in a field an id of its own, so a label can point to it', () => {
      function ChannelForm() {
        const form = useForm({ defaultValues: { channel: '' } });

        return (
          <Form form={form}>
            <Form.Field description="Pick one." label="Channel" name="channel">
              <Form.RadioGroup>
                <Form.RadioGroup.Item id="channel-email" value="email" />
                <label htmlFor="channel-email">Email</label>
                <Form.RadioGroup.Item id="channel-sms" value="sms" />
                <label htmlFor="channel-sms">SMS</label>
                <Form.RadioGroup.Item label="Push" value="push" />
              </Form.RadioGroup>
            </Form.Field>
          </Form>
        );
      }

      render(<ChannelForm />);

      fireEvent.click(screen.getByText('SMS'));
      expect(screen.getByRole('radio', { name: 'SMS' })).toBeChecked();
      expect(screen.getByRole('radio', { name: 'Email' })).not.toBeChecked();

      fireEvent.click(screen.getByText('Push'));
      expect(screen.getByRole('radio', { name: 'Push' })).toBeChecked();
      expect(screen.getByRole('radio', { name: 'Push' })).toHaveAccessibleDescription('Pick one.');
    });

    it('keeps the id set on the control and points the label to it', () => {
      function IdForm() {
        const form = useForm({ defaultValues: { bio: '', city: '', email: '', role: '' } });

        return (
          <Form form={form}>
            <Form.Field label="Email" name="email">
              <Form.Input id="signup-email" />
            </Form.Field>
            <Form.Field label="Bio" name="bio">
              <Form.Textarea id="signup-bio" />
            </Form.Field>
            <Form.Field label="Role" name="role">
              <Form.Select>
                <Form.Select.Trigger id="signup-role">
                  <Form.Select.Value />
                </Form.Select.Trigger>
              </Form.Select>
            </Form.Field>
            <Form.Field label="City" name="city">
              <Form.Autocomplete id="signup-city" items={['Lisbon']}>
                <Form.Autocomplete.Input />
              </Form.Autocomplete>
            </Form.Field>
          </Form>
        );
      }

      render(<IdForm />);

      for (const [label, id] of [
        ['Email', 'signup-email'],
        ['Bio', 'signup-bio'],
        ['Role', 'signup-role'],
        ['City', 'signup-city'],
      ]) {
        expect(screen.getByText(label)).toHaveAttribute('for', id);
        expect(screen.getByLabelText(label)).toHaveAttribute('id', id);
      }
    });

    it('lets Form.Label point to a control that Base UI does not know', () => {
      function CustomForm() {
        const form = useForm({ defaultValues: { code: '' } });

        return (
          <Form form={form}>
            <Form.Field name="code">
              <Form.Label htmlFor="invite-code">Code</Form.Label>
              <input id="invite-code" {...form.register('code')} />
            </Form.Field>
          </Form>
        );
      }

      render(<CustomForm />);

      expect(screen.getByRole('textbox', { name: 'Code' })).toHaveAttribute('id', 'invite-code');
    });

    it('follows the form back to enabled in a fieldset without a name', () => {
      function ToggledForm({ disabled }: { disabled: boolean }) {
        const form = useForm({ defaultValues, disabled });

        return (
          <Form form={form}>
            <Form.Fieldset legend="Contact">
              <Form.Input aria-label="Email" name="email" />
            </Form.Fieldset>
          </Form>
        );
      }

      const { rerender } = render(<ToggledForm disabled />);
      expect(screen.getByRole('group', { name: 'Contact' })).toBeDisabled();

      rerender(<ToggledForm disabled={false} />);
      expect(screen.getByRole('group', { name: 'Contact' })).toBeEnabled();
      expect(screen.getByRole('textbox', { name: 'Email' })).toBeEnabled();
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

    it('disables a select and an autocomplete by the prop of their trigger and input', () => {
      function PartsForm() {
        const form = useForm({ defaultValues: { city: '', role: '' } });

        return (
          <Form form={form}>
            <Form.Select name="role">
              <Form.Select.Trigger aria-label="Role" disabled />
            </Form.Select>
            <Form.Autocomplete items={['Lisbon']} name="city">
              <Form.Autocomplete.Input aria-label="City" disabled />
            </Form.Autocomplete>
          </Form>
        );
      }

      render(<PartsForm />);

      expect(screen.getByRole('combobox', { name: 'Role' })).toHaveAttribute('data-disabled');
      expect(screen.getByRole('combobox', { name: 'City' })).toBeDisabled();
    });

    it('disables a control by its own prop and still submits its value', async () => {
      function SwitchForm({
        onSubmit,
      }: {
        onSubmit: (values: { productUpdates: boolean }) => void;
      }) {
        const form = useForm({ defaultValues: { productUpdates: true } });

        return (
          <Form form={form} onSubmit={onSubmit}>
            <Form.Switch disabled label="Product updates" name="productUpdates" />
            <button type="submit">Save</button>
          </Form>
        );
      }

      const handleSubmit = vi.fn();
      render(<SwitchForm onSubmit={handleSubmit} />);

      expect(screen.getByRole('switch', { name: 'Product updates' })).toHaveAttribute(
        'data-disabled',
      );

      fireEvent.click(screen.getByRole('button', { name: 'Save' }));

      await waitFor(() => {
        expect(handleSubmit).toHaveBeenCalledWith({ productUpdates: true }, expect.anything());
      });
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

  describe('Form.ToggleGroup', () => {
    type TextValues = { alignment: string; styles: string[] };

    function TextForm({
      alignment = 'left',
      disabled,
      onSubmit,
      required,
    }: {
      alignment?: string;
      disabled?: boolean;
      onSubmit?: (values: TextValues) => void;
      required?: boolean;
    }) {
      const form = useForm<TextValues>({ defaultValues: { alignment, styles: ['bold'] } });

      return (
        <Form form={form} onSubmit={onSubmit}>
          <Form.Field
            description="For every page."
            disabled={disabled}
            label="Alignment"
            name="alignment"
          >
            <Form.ToggleGroup required={required}>
              <Toggle value="left">Left</Toggle>
              <Toggle value="right">Right</Toggle>
            </Form.ToggleGroup>
          </Form.Field>
          <Form.ToggleGroup aria-label="Styles" multiple name="styles">
            <Toggle value="bold">Bold</Toggle>
            <Toggle value="italic">Italic</Toggle>
          </Form.ToggleGroup>
          <button
            onClick={() => form.setError('alignment', { message: 'Pick one.' })}
            type="button"
          >
            Fail
          </button>
          <button onClick={() => form.setFocus('alignment')} type="button">
            Focus
          </button>
          <Form.Button type="submit">Submit</Form.Button>
        </Form>
      );
    }

    it('takes its name and description from the field, and its state from the form', () => {
      render(<TextForm />);

      const group = screen.getByRole('group', { name: 'Alignment' });

      expect(group).toHaveAccessibleDescription('For every page.');
      expect(group).toHaveAttribute('data-slot', 'toggle-group');
      expect(within(group).getByRole('button', { name: 'Left' })).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(within(group).getByRole('button', { name: 'Right' })).toHaveAttribute(
        'aria-pressed',
        'false',
      );
    });

    it('submits the value itself, or an array with `multiple`', async () => {
      const handleSubmit = vi.fn();
      render(<TextForm onSubmit={handleSubmit} />);

      fireEvent.click(screen.getByRole('button', { name: 'Right' }));
      fireEvent.click(screen.getByRole('button', { name: 'Italic' }));
      fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

      await waitFor(() => {
        expect(handleSubmit).toHaveBeenLastCalledWith(
          { alignment: 'right', styles: ['bold', 'italic'] },
          expect.anything(),
        );
      });
    });

    it('holds an empty string once no toggle is on, which `required` prevents', async () => {
      const handleSubmit = vi.fn();
      const { rerender } = render(<TextForm onSubmit={handleSubmit} required />);

      fireEvent.click(screen.getByRole('button', { name: 'Left' }));
      expect(screen.getByRole('button', { name: 'Left' })).toHaveAttribute('aria-pressed', 'true');

      rerender(<TextForm onSubmit={handleSubmit} />);
      fireEvent.click(screen.getByRole('button', { name: 'Left' }));
      expect(screen.getByRole('button', { name: 'Left' })).toHaveAttribute('aria-pressed', 'false');

      fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
      await waitFor(() => {
        expect(handleSubmit).toHaveBeenLastCalledWith(
          { alignment: '', styles: ['bold'] },
          expect.anything(),
        );
      });
    });

    it('takes the error and the focus from React Hook Form', async () => {
      render(<TextForm />);

      fireEvent.click(screen.getByRole('button', { name: 'Fail' }));
      expect(await screen.findByText('Pick one.')).toBeInTheDocument();
      expect(screen.getByRole('group', { name: 'Alignment' })).toHaveAttribute(
        'aria-invalid',
        'true',
      );
      expect(screen.getByRole('group', { name: 'Styles' })).not.toHaveAttribute('aria-invalid');

      fireEvent.click(screen.getByRole('button', { name: 'Focus' }));
      await waitFor(() => expect(screen.getByRole('button', { name: 'Left' })).toHaveFocus());
    });

    it("keeps its own `aria-label` over the field's label", () => {
      function ViewForm() {
        const form = useForm({ defaultValues: { view: 'day' } });

        return (
          <Form form={form}>
            <Form.Field label="View" name="view">
              <Form.ToggleGroup aria-label="Calendar view">
                <Toggle value="day">Day</Toggle>
              </Form.ToggleGroup>
            </Form.Field>
          </Form>
        );
      }

      render(<ViewForm />);

      expect(screen.getByRole('group')).toHaveAccessibleName('Calendar view');
    });

    it('focuses its first enabled toggle', async () => {
      function PlanForm() {
        const form = useForm({ defaultValues: { plan: '' } });

        return (
          <Form form={form}>
            <Form.ToggleGroup aria-label="Plan" name="plan">
              <Toggle disabled value="free">
                Free
              </Toggle>
              <Toggle value="team">Team</Toggle>
            </Form.ToggleGroup>
            <button onClick={() => form.setFocus('plan')} type="button">
              Focus
            </button>
          </Form>
        );
      }

      render(<PlanForm />);

      fireEvent.click(screen.getByRole('button', { name: 'Focus' }));
      await waitFor(() => expect(screen.getByRole('button', { name: 'Team' })).toHaveFocus());
    });

    it('is disabled with its field', () => {
      render(<TextForm disabled />);

      expect(screen.getByRole('button', { name: 'Left' })).toBeDisabled();
      expect(screen.getByRole('button', { name: 'Bold' })).toBeEnabled();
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
