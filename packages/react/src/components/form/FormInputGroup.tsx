'use client';

import * as React from 'react';

import { useFieldInput } from './Form.context';
import { type FormInputProps } from './FormInput';
import { type FormTextareaProps } from './FormTextarea';
import { InputGroup } from './InputGroup';

type FormInputGroupProps = React.ComponentProps<typeof InputGroup>;

function FormInputGroupInput(props: Omit<FormInputProps, 'unstyled'>) {
  return <InputGroup.Input {...props} {...useFieldInput(props)} />;
}

function FormInputGroupRoot(props: FormInputGroupProps) {
  return <InputGroup {...props} />;
}

function FormInputGroupTextarea(props: Omit<FormTextareaProps, 'unstyled'>) {
  return <InputGroup.Textarea {...props} {...useFieldInput(props)} />;
}

/** With several inputs, put it in a `Form.Fieldset`: a `Form.Field` holds one control. */
const FormInputGroup = Object.assign(FormInputGroupRoot, {
  Addon: InputGroup.Addon,
  Button: InputGroup.Button,
  Icon: InputGroup.Icon,
  Input: FormInputGroupInput,
  Text: InputGroup.Text,
  Textarea: FormInputGroupTextarea,
});

export { FormInputGroup };
export type { FormInputGroupProps };
