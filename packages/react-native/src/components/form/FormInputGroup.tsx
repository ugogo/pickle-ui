import { FormInputGroupContext } from './Form.context';
import { InputGroup } from './InputGroup';

export type FormInputGroupProps = React.ComponentProps<typeof InputGroup>;

/**
 * An `InputGroup` whose `Form.Input` renders `InputGroup.Input`, which frames
 * the group as invalid while its own value has an error.
 */
export function FormInputGroup(props: FormInputGroupProps) {
  return (
    <FormInputGroupContext value>
      <InputGroup {...props} />
    </FormInputGroupContext>
  );
}
