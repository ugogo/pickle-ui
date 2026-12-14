'use client';

import { Field } from '@base-ui/react/field';
import { type Input as InputPrimitive } from '@base-ui/react/input';
import { mergeProps } from '@base-ui/react/merge-props';
import * as React from 'react';

import { composeRefs } from '../../lib/compose-refs';
import {
  FormFieldContext,
  FormInputGroupContext,
  useFieldControl,
  useFieldRegistration,
  type WithoutAriaInvalid,
} from './Form.context';
import { Input } from './Input';
import { InputGroupInput } from './InputGroup';

type FormInputProps = WithoutAriaInvalid<React.ComponentProps<typeof Input>>;

function FormInput({ id, name, render, ...props }: FormInputProps) {
  const groupRole = React.useContext(FormInputGroupContext);
  const field = React.useContext(FormFieldContext);
  const registration = useFieldRegistration(name);

  const controlProps = useFieldControl({
    id,
    name: registration.name,
    ownField: groupRole === 'own-field',
  });

  const inputProps = {
    ...props,
    ...registration,
    ...controlProps,
    // Base UI names an input after its field, a group's included, and React Hook Form files
    // the text under the name of the input that changed. A native input has no field to name it.
    render: props.nativeInput
      ? undefined
      : (renderProps: React.ComponentProps<'input'>, state: InputPrimitive.State) => {
          const namedProps = { ...renderProps, name: registration.name };

          if (typeof render === 'function') {
            return render(namedProps, state);
          }

          if (!render) {
            return <input {...namedProps} />;
          }

          const element = render as React.ReactElement<typeof renderProps>;

          return React.cloneElement(element, {
            ...mergeProps(namedProps, element.props),
            // React Hook Form reads and focuses the input through Base UI's ref.
            ref: composeRefs(namedProps.ref, element.props.ref),
          });
        },
  };

  if (!groupRole) {
    return <Input {...inputProps} />;
  }

  if (groupRole === 'field-control') {
    return <InputGroupInput {...inputProps} />;
  }

  // A Base UI field gives every control in it one id, so an input after the first gets a field
  // of its own, with no element.
  return (
    <Field.Root disabled={field?.disabled} render={({ children }) => <>{children}</>}>
      <InputGroupInput {...inputProps} />
    </Field.Root>
  );
}

export { FormInput };
export type { FormInputProps };
