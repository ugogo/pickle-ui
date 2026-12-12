'use client';

import * as React from 'react';

import { FormInputGroupContext } from './Form.context';
import { FormInput, type FormInputProps } from './FormInput';
import { InputGroup } from './InputGroup';

type FormInputGroupProps = React.ComponentProps<typeof InputGroup>;

function FormInputGroup({ children, ...props }: FormInputGroupProps) {
  const childArray = React.Children.toArray(children);
  const controlIndex = childArray.findIndex(isFormInputElement);

  // The field's label, id and messages go to the first input.
  const groupChildren = childArray.map((child, index) =>
    index === controlIndex && isFormInputElement(child) ? (
      <FormInputGroupContext.Provider key={child.key} value="field-control">
        {child}
      </FormInputGroupContext.Provider>
    ) : (
      child
    ),
  );

  return (
    <FormInputGroupContext.Provider value="own-field">
      <InputGroup {...props}>{groupChildren}</InputGroup>
    </FormInputGroupContext.Provider>
  );
}

function isFormInputElement(child: React.ReactNode): child is React.ReactElement<FormInputProps> {
  return React.isValidElement(child) && child.type === FormInput;
}

export { FormInputGroup };
export type { FormInputGroupProps };
