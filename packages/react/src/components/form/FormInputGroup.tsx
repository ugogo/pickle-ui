'use client';

import * as React from 'react';

import { FormInputGroupContext } from './Form.context';
import { InputGroup } from './InputGroup';

type FormInputGroupProps = React.ComponentProps<typeof InputGroup>;

/**
 * An `InputGroup` whose `Form.Input` renders `InputGroup.Input`. With several inputs, put it in a
 * `Form.Fieldset`: a `Form.Field` holds one control.
 */
function FormInputGroup(props: FormInputGroupProps) {
  return (
    <FormInputGroupContext.Provider value>
      <InputGroup {...props} />
    </FormInputGroupContext.Provider>
  );
}

export { FormInputGroup };
export type { FormInputGroupProps };
