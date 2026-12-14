import { zodResolver } from '@hookform/resolvers/zod';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { createRef, Profiler, useEffect } from 'react';
import { type FieldValues, useForm } from 'react-hook-form';
import { type TextInputInstance } from 'react-native';
import { z } from 'zod/v4';

import { Button } from '../Button';
import { Form, type FormInputProps, type FormProps } from './Form';

type TestFormValues = {
  channel: string;
  email: string;
  message: string;
  terms: boolean;
  username: string;
};

const defaultValues: TestFormValues = {
  channel: 'email',
  email: '',
  message: '',
  terms: false,
  username: '',
};

function TestForm({
  fieldErrors,
  onSubmit,
}: {
  fieldErrors?: Partial<Record<keyof TestFormValues, string>>;
  onSubmit: (values: TestFormValues) => void;
}) {
  const form = useForm<TestFormValues>({ defaultValues });

  useEffect(() => {
    for (const [name, message] of Object.entries(fieldErrors ?? {}) as [
      keyof TestFormValues,
      string,
    ][]) {
      form.setError(name, { message, type: 'manual' });
    }
  }, [fieldErrors, form]);

  return (
    <Form form={form} onSubmit={onSubmit}>
      <Form.Field description="We'll send a confirmation link." label="Email" name="email">
        <Form.Input autoComplete="email" />
      </Form.Field>

      <Form.Field label="Username" name="username">
        <Form.InputGroup testID="username-group">
          <Form.InputGroup.Addon>@</Form.InputGroup.Addon>
          <Form.InputGroup.Input />
        </Form.InputGroup>
      </Form.Field>

      <Form.Field label="Message" name="message">
        <Form.Textarea />
      </Form.Field>

      <Form.Field label="Notification channel" name="channel">
        <Form.RadioGroup>
          <Form.RadioGroup.Item label="Email" value="email" />
          <Form.RadioGroup.Item label="SMS" value="sms" />
        </Form.RadioGroup>
      </Form.Field>

      <Form.Field name="terms">
        <Form.Checkbox label="Accept terms" />
      </Form.Field>

      <Form.Button>Submit</Form.Button>
    </Form>
  );
}

const weighingSchema = z.object({
  kilograms: z.string().transform((value) => Math.round(Number(value) * 1000)),
});

const nameSchema = z.object({ firstName: z.string(), lastName: z.string().min(1) });

/** An app's own root, typed like `Form`. */
function AppForm<FormValues extends FieldValues, Output>(props: FormProps<FormValues, Output>) {
  return <Form {...props} />;
}

function HandleForm() {
  const form = useForm({ defaultValues: { handle: '' } });

  useEffect(() => {
    form.setError('handle', { message: 'Pick another handle.', type: 'manual' });
  }, [form]);

  return (
    <Form form={form}>
      <Form.Field label="Handle" name="handle">
        <Form.InputGroup testID="handle-group">
          <Form.InputGroup.Addon>@</Form.InputGroup.Addon>
          <HandleInput disabled />
        </Form.InputGroup>
      </Form.Field>
    </Form>
  );
}

/** An app's own input, built on `Form.InputGroup.Input`. */
function HandleInput(props: FormInputProps) {
  return <Form.InputGroup.Input {...props} />;
}

/** A field without a name, around two inputs with their own. */
function NameForm({
  firstRef,
  lastNameError,
  lastRef,
}: {
  firstRef?: React.Ref<TextInputInstance>;
  lastNameError?: string;
  lastRef?: React.Ref<TextInputInstance>;
}) {
  const form = useForm({
    defaultValues: { firstName: '', lastName: '' },
    resolver: zodResolver(nameSchema),
  });

  useEffect(() => {
    if (lastNameError) form.setError('lastName', { message: lastNameError, type: 'manual' });
  }, [form, lastNameError]);

  return (
    <Form form={form} onSubmit={jest.fn()}>
      <Form.Field label="Full name">
        <Form.InputGroup testID="name-group">
          <Form.InputGroup.Input name="firstName" placeholder="First" ref={firstRef} />
          <Form.InputGroup.Input
            accessibilityLabel="Last name"
            name="lastName"
            placeholder="Last"
            ref={lastRef}
          />
        </Form.InputGroup>
      </Form.Field>
    </Form>
  );
}

function WeighingForm({ onSubmit }: { onSubmit: (values: { kilograms: number }) => void }) {
  const form = useForm({
    defaultValues: { kilograms: '' },
    resolver: zodResolver(weighingSchema),
  });

  return (
    <AppForm form={form} onSubmit={onSubmit}>
      <Form.Field label="Weight" name="kilograms">
        <Form.Input />
      </Form.Field>

      <Form.Button>Submit</Form.Button>
    </AppForm>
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
    <Form form={form} onSubmit={jest.fn()}>
      <Profiler id="email" onRender={onEmailRender}>
        <Form.Field label="Email" name="email">
          <Form.Input />
        </Form.Field>
      </Profiler>

      <Form.Field label="Message" name="message">
        <Form.Input />
      </Form.Field>

      <Form.Button>Submit</Form.Button>
    </Form>
  );
}

describe('Form', () => {
  it('binds fields and submits React Hook Form values', async () => {
    const handleSubmit = jest.fn();
    await render(<TestForm onSubmit={handleSubmit} />);

    await fireEvent.changeText(screen.getByLabelText('Email'), 'ugo@example.com');
    await fireEvent.changeText(screen.getByLabelText('Username'), 'ugo');
    await fireEvent.changeText(screen.getByLabelText('Message'), 'Hello');
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Accept terms' }));
    await fireEvent.press(screen.getByRole('radio', { name: 'SMS' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith(
        {
          channel: 'sms',
          email: 'ugo@example.com',
          message: 'Hello',
          terms: true,
          username: 'ugo',
        },
        undefined,
      );
    });
  });

  it("submits the resolver's output when it differs from the typed values", async () => {
    const handleSubmit = jest.fn();
    await render(<WeighingForm onSubmit={handleSubmit} />);

    await fireEvent.changeText(screen.getByLabelText('Weight'), '4.2');
    await fireEvent.press(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({ kilograms: 4200 }, undefined);
    });
  });

  it('submits from the return key, like Enter on the web', async () => {
    const handleSubmit = jest.fn();
    await render(<TestForm onSubmit={handleSubmit} />);

    await fireEvent(screen.getByLabelText('Email'), 'submitEditing');

    await waitFor(() => expect(handleSubmit).toHaveBeenCalledTimes(1));
  });

  it('sends one submit at a time: the return key waits for the one running', async () => {
    const settles: (() => void)[] = [];
    const handleSubmit = jest.fn(() => new Promise<void>((resolve) => settles.push(resolve)));
    await render(<TestForm onSubmit={handleSubmit} />);
    const email = screen.getByLabelText('Email');

    await fireEvent(email, 'submitEditing');
    await waitFor(() => expect(handleSubmit).toHaveBeenCalledTimes(1));
    await fireEvent(email, 'submitEditing');
    expect(handleSubmit).toHaveBeenCalledTimes(1);

    settles[0]?.();
    await waitFor(async () => {
      await fireEvent(email, 'submitEditing');
      expect(handleSubmit).toHaveBeenCalledTimes(2);
    });
  });

  it('keeps the description above the error', async () => {
    await render(
      <TestForm fieldErrors={{ email: 'Enter a valid email address.' }} onSubmit={jest.fn()} />,
    );

    expect(await screen.findByText('Enter a valid email address.')).toBeOnTheScreen();
    expect(screen.getByText("We'll send a confirmation link.")).toBeOnTheScreen();
    expect(screen.getByLabelText('Email')).toHaveProp(
      'className',
      expect.stringContaining('border-destructive/36'),
    );
  });

  it('re-renders a field only when its own error changes', async () => {
    const onEmailRender = jest.fn();
    await render(<ProfiledForm onEmailRender={onEmailRender} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Submit' }));
    expect(await screen.findAllByText('Required')).toHaveLength(2);
    onEmailRender.mockClear();

    await fireEvent.changeText(screen.getByLabelText('Message'), 'Hello');
    await waitFor(() => expect(screen.getAllByText('Required')).toHaveLength(1));
    await fireEvent(screen.getByLabelText('Message'), 'blur');
    expect(onEmailRender).not.toHaveBeenCalled();

    await fireEvent.changeText(screen.getByLabelText('Email'), 'ugo@example.com');
    await waitFor(() => expect(screen.queryByText('Required')).toBeNull());
    expect(onEmailRender).toHaveBeenCalled();
  });

  it('shows the errors of nested fields validated by their parent name', async () => {
    function AddressForm() {
      const form = useForm({
        defaultValues: { address: { street: '' } },
        resolver: zodResolver(z.object({ address: z.object({ street: required }) })),
      });

      return (
        <Form form={form} onSubmit={jest.fn()}>
          <Form.Field label="Street" name="address.street">
            <Form.Input />
          </Form.Field>
          <Button onPress={() => void form.trigger('address')}>Next</Button>
        </Form>
      );
    }

    await render(<AddressForm />);
    await fireEvent.press(screen.getByRole('button', { name: 'Next' }));

    expect(await screen.findByText('Required')).toBeOnTheScreen();
  });

  it('frames an input group as invalid from the field', async () => {
    await render(
      <TestForm fieldErrors={{ username: 'Pick another username.' }} onSubmit={jest.fn()} />,
    );

    expect(await screen.findByText('Pick another username.')).toBeOnTheScreen();
    expect(screen.getByTestId('username-group')).toHaveProp(
      'className',
      expect.stringContaining('border-destructive/36'),
    );
  });

  it('frames an input group from a Form.Input wrapped in another component', async () => {
    await render(<HandleForm />);

    expect(await screen.findByText('Pick another handle.')).toBeOnTheScreen();
    expect(screen.getByLabelText('Handle')).toBeDisabled();
    expect(screen.getByTestId('handle-group')).toHaveProp(
      'className',
      expect.stringMatching(/opacity-64.*border-destructive\/36/),
    );
  });

  it('frames an input group from the error of an input with its own name', async () => {
    const { rerender } = await render(<NameForm />);
    const invalidFrame = expect.stringContaining('border-destructive/36');

    expect(screen.getByTestId('name-group')).not.toHaveProp('className', invalidFrame);

    await rerender(<NameForm lastNameError="Enter a last name." />);

    expect(screen.getByTestId('name-group')).toHaveProp('className', invalidFrame);
  });

  it('focuses the first input of the field when its label is pressed', async () => {
    const firstRef = createRef<TextInputInstance>();
    const lastRef = createRef<TextInputInstance>();
    await render(<NameForm firstRef={firstRef} lastRef={lastRef} />);

    // The test renderer's inputs share one `focus` mock: give each its own.
    const focusFirst = jest.fn();
    const focusLast = jest.fn();
    Object.assign(firstRef.current!, { focus: focusFirst });
    Object.assign(lastRef.current!, { focus: focusLast });

    await fireEvent.press(screen.getByText('Full name'));
    expect(focusFirst).toHaveBeenCalledTimes(1);

    // The first input re-renders alone, which keeps its place.
    await fireEvent.changeText(screen.getByPlaceholderText('First'), 'Ada');
    await fireEvent.press(screen.getByText('Full name'));
    expect(focusFirst).toHaveBeenCalledTimes(2);
    expect(focusLast).not.toHaveBeenCalled();
  });

  it('focuses the first invalid input after a submit', async () => {
    const firstRef = createRef<TextInputInstance>();
    const lastRef = createRef<TextInputInstance>();
    await render(<NameForm firstRef={firstRef} lastRef={lastRef} />);

    const focusFirst = jest.fn();
    const focusLast = jest.fn();
    Object.assign(firstRef.current!, { focus: focusFirst });
    Object.assign(lastRef.current!, { focus: focusLast });

    await fireEvent(screen.getByPlaceholderText('First'), 'submitEditing');

    await waitFor(() => expect(focusLast).toHaveBeenCalled());
    expect(focusFirst).not.toHaveBeenCalled();
  });

  it('names an input by the field label unless it has its own', async () => {
    await render(<NameForm />);

    expect(screen.getByPlaceholderText('First')).toHaveProp(
      'aria-labelledby',
      screen.getByText('Full name').props.nativeID,
    );
    expect(screen.getByLabelText('Last name')).not.toHaveProp('aria-labelledby');
  });

  it('marks a checkbox invalid from React Hook Form state', async () => {
    await render(
      <TestForm fieldErrors={{ terms: 'Accept the terms to continue.' }} onSubmit={jest.fn()} />,
    );

    expect(await screen.findByText('Accept the terms to continue.')).toBeOnTheScreen();
  });

  it('names the radio group by the field label', async () => {
    await render(<TestForm onSubmit={jest.fn()} />);

    expect(screen.getByLabelText('Notification channel')).toHaveProp('role', 'radiogroup');
  });

  it('throws when a binding has no field name', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});

    function Unnamed() {
      const form = useForm();
      return (
        <Form form={form}>
          <Form.Input />
        </Form>
      );
    }

    await expect(render(<Unnamed />)).rejects.toThrow(
      'A form control requires a name prop or a parent <Form.Field name="...">.',
    );
  });
});
