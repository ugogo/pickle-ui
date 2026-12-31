import { zodResolver } from '@hookform/resolvers/zod';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { createRef, Profiler, useEffect, useImperativeHandle } from 'react';
import { type FieldValues, useForm, type UseFormProps, type UseFormReturn } from 'react-hook-form';
import { AccessibilityInfo, Platform, type TextInputInstance } from 'react-native';
import { z } from 'zod/v4';

import { Button } from '../Button';
import { Toggle, type ToggleGroupProps } from '../Toggle';
import { Form, type FormFieldProps, type FormInputProps, type FormProps } from './Form';

// No motion: an error's height animates in JavaScript, which re-renders on every frame.
jest.mock('uniwind', () => ({
  ...jest.requireActual('uniwind'),
  useCSSVariable: (names: string | string[]) => (Array.isArray(names) ? names.map(() => 0) : 0),
}));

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

/** One of each control, in fields that share their props. */
function ControlsForm({
  formRef,
  options,
  ...field
}: Partial<FormFieldProps> & { formRef?: React.Ref<UseFormReturn>; options?: UseFormProps }) {
  const form = useForm(options);
  useImperativeHandle(formRef, () => form);

  return (
    <Form form={form}>
      <Form.Field name="input" {...field}>
        <Form.Input testID="input" />
      </Form.Field>

      <Form.Field name="textarea" {...field}>
        <Form.Textarea testID="textarea" />
      </Form.Field>

      <Form.Field name="group" {...field}>
        <Form.InputGroup testID="group">
          <Form.InputGroup.Input testID="group-input" />
        </Form.InputGroup>
      </Form.Field>

      <Form.Field name="checkbox" {...field}>
        <Form.Checkbox label="Checkbox" />
      </Form.Field>

      <Form.Field name="radio" {...field}>
        <Form.RadioGroup>
          <Form.RadioGroup.Item label="Radio" value="a" />
        </Form.RadioGroup>
      </Form.Field>

      <Form.Field name="radioCards" {...field}>
        <Form.RadioCards>
          <Form.RadioCards.Item value="a">Radio card</Form.RadioCards.Item>
        </Form.RadioCards>
      </Form.Field>

      <Form.Field name="checkboxCards" {...field}>
        <Form.CheckboxCards>
          <Form.CheckboxCards.Item value="a">Checkbox card</Form.CheckboxCards.Item>
        </Form.CheckboxCards>
      </Form.Field>

      <Form.Field name="toggleGroup" {...field}>
        <Form.ToggleGroup>
          <Toggle value="a">Toggle</Toggle>
        </Form.ToggleGroup>
      </Form.Field>
    </Form>
  );
}

/** The options of `ControlsForm`: each is pressed, where the text inputs are typed in. */
function getOptions() {
  return [
    ...screen.getAllByRole('checkbox'),
    ...screen.getAllByRole('radio'),
    ...screen.getAllByRole('togglebutton'),
  ];
}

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
        <Form.InputGroup>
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

function AlignmentForm({
  defaultValue,
  onSubmit,
  ...props
}: Pick<ToggleGroupProps, 'multiple' | 'required'> & {
  defaultValue?: string | string[];
  onSubmit: (values: FieldValues) => void;
}) {
  const form = useForm<FieldValues>({ defaultValues: { alignment: defaultValue } });

  return (
    <Form form={form} onSubmit={onSubmit}>
      <Form.Field label="Alignment" name="alignment">
        <Form.ToggleGroup testID="alignment" {...props}>
          <Toggle value="left">Left</Toggle>
          <Toggle value="right">Right</Toggle>
        </Form.ToggleGroup>
      </Form.Field>
      <Form.Button>Submit</Form.Button>
    </Form>
  );
}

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

    const texts = await screen.findAllByText(/confirmation link|valid email/);
    expect(texts.map((text) => text.children[0])).toEqual([
      "We'll send a confirmation link.",
      'Enter a valid email address.',
    ]);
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

  it('frames an input group from a Form.Input wrapped in another component', async () => {
    await render(<HandleForm />);

    expect(await screen.findByText('Pick another handle.')).toBeOnTheScreen();
    expect(screen.getByLabelText('Handle')).toBeDisabled();
    expect(screen.getByTestId('handle-group')).toHaveProp(
      'className',
      expect.stringMatching(/opacity-disabled.*border-destructive\/36/),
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
    expect(screen.getByTestId('checkbox-fill').parent).toHaveProp(
      'className',
      expect.stringContaining('border-destructive'),
    );
  });

  it("marks every control invalid from its field's error prop", async () => {
    const { rerender } = await render(<ControlsForm />);
    // Without the layer of a checked card, which draws the error's border too.
    const countInvalid = () =>
      screen.container.queryAll(
        (node) =>
          /border-destructive/.test(node.props.className) &&
          node.props.testID !== 'option-card-checked',
      ).length;

    expect(countInvalid()).toBe(0);

    await rerender(<ControlsForm error="Taken" />);
    expect(screen.getAllByText('Taken')).toHaveLength(8);
    expect(countInvalid()).toBe(8);
  });

  it('marks the radios invalid from React Hook Form state', async () => {
    await render(<TestForm fieldErrors={{ channel: 'Pick a channel.' }} onSubmit={jest.fn()} />);

    expect(await screen.findByText('Pick a channel.')).toBeOnTheScreen();
    for (const radio of screen.getAllByRole('radio')) {
      expect(radio.children[0]).toHaveProp(
        'className',
        expect.stringContaining('border-destructive'),
      );
    }
  });

  it("keeps React Hook Form's message while its own error is false", async () => {
    const formRef = createRef<UseFormReturn>();
    await render(<ControlsForm error={false} formRef={formRef} />);

    await act(() => formRef.current!.setError('input', { message: 'Required' }));
    expect(screen.getByText('Required')).toBeOnTheScreen();
  });

  it.each([
    ['form', { options: { disabled: true } }],
    ['field', { disabled: true }],
  ])('disables every control of a disabled %s, and fades its label', async (_, props) => {
    await render(<ControlsForm label="Label" {...props} />);

    for (const label of screen.getAllByText('Label')) {
      expect(label).toHaveProp('className', expect.stringContaining('opacity-disabled'));
    }

    // Its row fades it already.
    expect(screen.getByText('Checkbox')).not.toHaveProp(
      'className',
      expect.stringContaining('opacity-disabled'),
    );

    for (const testID of ['input', 'textarea', 'group-input']) {
      expect(screen.getByTestId(testID)).toHaveProp('editable', false);
    }
    for (const option of getOptions()) {
      expect(option).toBeDisabled();
    }
  });

  it('follows the form back to enabled in a field without a name', async () => {
    function ToggledForm({ disabled }: { disabled: boolean }) {
      const form = useForm({ defaultValues: { domain: '' }, disabled });

      return (
        <Form form={form}>
          <Form.Field label="Domain">
            <Form.Input name="domain" testID="domain" />
          </Form.Field>
        </Form>
      );
    }

    const { rerender } = await render(<ToggledForm disabled />);
    expect(screen.getByTestId('domain')).toHaveProp('editable', false);

    await rerender(<ToggledForm disabled={false} />);
    expect(screen.getByTestId('domain')).toHaveProp('editable', true);
    expect(screen.getByText('Domain')).toHaveProp(
      'className',
      expect.not.stringContaining('opacity-disabled'),
    );
  });

  it('marks the fields of pressed options as touched', async () => {
    const formRef = createRef<UseFormReturn>();
    await render(<ControlsForm formRef={formRef} />);

    for (const option of getOptions()) {
      await fireEvent.press(option);
    }

    for (const name of ['checkbox', 'checkboxCards', 'radio', 'radioCards', 'toggleGroup']) {
      expect(formRef.current!.getFieldState(name).isTouched).toBe(true);
    }
  });

  it('clears pressed options on a reset without default values', async () => {
    const formRef = createRef<UseFormReturn>();
    await render(<ControlsForm formRef={formRef} />);

    for (const option of getOptions()) {
      await fireEvent.press(option);
      expect(option.props.accessibilityState.checked).toBe(true);
    }

    await act(() => formRef.current!.reset());
    for (const option of getOptions()) {
      expect(option.props.accessibilityState.checked).toBe(false);
    }
  });

  it('announces an error when it appears', async () => {
    const announce = jest.mocked(AccessibilityInfo.announceForAccessibilityWithOptions);
    announce.mockClear();

    const { rerender } = await render(<Form.Error>Pick {2} alerts.</Form.Error>);
    await rerender(<Form.Error>Pick {2} alerts.</Form.Error>);

    expect(screen.getByRole('alert')).toHaveProp('accessibilityLiveRegion', 'polite');
    expect(announce).toHaveBeenCalledTimes(1);
    expect(announce).toHaveBeenCalledWith('Pick 2 alerts.', { queue: true });

    // Android announces the live region by itself.
    const os = jest.replaceProperty(Platform, 'OS', 'android');
    await rerender(<Form.Error>Pick {3} alerts.</Form.Error>);
    expect(announce).toHaveBeenCalledTimes(1);
    os.restore();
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

describe('Form.ToggleGroup', () => {
  const press = async (name: string) => fireEvent.press(screen.getByRole('togglebutton', { name }));

  const submit = async () => fireEvent.press(screen.getByRole('button', { name: 'Submit' }));

  it('holds the value itself, and an empty text when none is on', async () => {
    const onSubmit = jest.fn();
    await render(<AlignmentForm defaultValue="left" onSubmit={onSubmit} />);

    await press('Right');
    await submit();
    await waitFor(() => expect(onSubmit.mock.lastCall?.[0]).toEqual({ alignment: 'right' }));

    await press('Right');
    await submit();
    await waitFor(() => expect(onSubmit.mock.lastCall?.[0]).toEqual({ alignment: '' }));
  });

  it('keeps a value while `required`', async () => {
    const onSubmit = jest.fn();
    await render(<AlignmentForm defaultValue="left" onSubmit={onSubmit} required />);

    await press('Left');
    await submit();

    await waitFor(() => expect(onSubmit.mock.lastCall?.[0]).toEqual({ alignment: 'left' }));
  });

  it('holds an array with `multiple`', async () => {
    const onSubmit = jest.fn();
    await render(<AlignmentForm multiple onSubmit={onSubmit} />);

    await press('Left');
    await press('Right');
    await submit();

    await waitFor(() =>
      expect(onSubmit.mock.lastCall?.[0]).toEqual({ alignment: ['left', 'right'] }),
    );
  });

  it("is named by its field's label", async () => {
    await render(<AlignmentForm defaultValue="left" onSubmit={jest.fn()} />);

    expect(screen.getByTestId('alignment')).toHaveAccessibleName('Alignment');
  });
});
