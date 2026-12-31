import { use } from 'react';

import { Button, type ButtonProps } from '../Button';
import { FormSubmitContext } from './Form.context';
import { FormAutocomplete, type FormAutocompleteProps } from './FormAutocomplete';
import { FormCheckbox, type FormCheckboxProps } from './FormCheckbox';
import { FormCheckboxCards, type FormCheckboxCardsProps } from './FormCheckboxCards';
import { FormDescription, type FormDescriptionProps } from './FormDescription';
import { FormError, type FormErrorProps } from './FormError';
import { FormField, type FormFieldProps } from './FormField';
import { FormInput, type FormInputProps } from './FormInput';
import { FormInputGroup, type FormInputGroupProps } from './FormInputGroup';
import { FormFieldLabel, type FormLabelProps } from './FormLabel';
import { FormRadioCards, type FormRadioCardsProps } from './FormRadioCards';
import { FormRadioGroup, type FormRadioGroupProps } from './FormRadioGroup';
import { type FormProps, FormRoot } from './FormRoot';
import { FormTextarea, type FormTextareaProps } from './FormTextarea';
import { FormToggleGroup, type FormToggleGroupProps } from './FormToggleGroup';

export type FormButtonProps = ButtonProps;

/**
 * A `Button` that submits the form when pressed, like the web's submit
 * button. Pass `onPress` to give it another action.
 */
function FormButton({ onPress, ...props }: FormButtonProps) {
  const submit = use(FormSubmitContext);

  return <Button onPress={onPress ?? submit} {...props} />;
}

/** Binds the controls to React Hook Form: their values, labels and error messages. */
const Form = Object.assign(FormRoot, {
  Autocomplete: FormAutocomplete,
  Button: FormButton,
  Checkbox: FormCheckbox,
  CheckboxCards: FormCheckboxCards,
  Description: FormDescription,
  Error: FormError,
  Field: FormField,
  Input: FormInput,
  InputGroup: FormInputGroup,
  Label: FormFieldLabel,
  RadioCards: FormRadioCards,
  RadioGroup: FormRadioGroup,
  Textarea: FormTextarea,
  ToggleGroup: FormToggleGroup,
});

export { Form };
export type {
  FormAutocompleteProps,
  FormCheckboxCardsProps,
  FormCheckboxProps,
  FormDescriptionProps,
  FormErrorProps,
  FormFieldProps,
  FormInputGroupProps,
  FormInputProps,
  FormLabelProps,
  FormProps,
  FormRadioCardsProps,
  FormRadioGroupProps,
  FormTextareaProps,
  FormToggleGroupProps,
};
