'use client';

import * as React from 'react';

import { type FormInputProps } from './form-input';
import { useFieldInput } from './form.context';
import { InputGroup } from './input-group';

type FormInputGroupProps = React.ComponentProps<typeof InputGroup>;

function FormInputGroupInput(props: Omit<FormInputProps, 'unstyled'>) {
  return <InputGroup.Input {...props} {...useFieldInput(props)} />;
}

function FormInputGroupRoot(props: FormInputGroupProps) {
  return <InputGroup {...props} />;
}

/** With several inputs, put it in a `Form.Fieldset`: a `Form.Field` holds one control. */
const FormInputGroup = Object.assign(FormInputGroupRoot, {
  Addon: InputGroup.Addon,
  Button: InputGroup.Button,
  Icon: InputGroup.Icon,
  Input: FormInputGroupInput,
  Text: InputGroup.Text,
});

export { FormInputGroup };
export type { FormInputGroupProps };
