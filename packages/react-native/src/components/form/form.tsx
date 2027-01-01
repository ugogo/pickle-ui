import { use } from 'react';

import { Button, type ButtonProps } from '../button';
import { FormAutocomplete, type FormAutocompleteProps } from './form-autocomplete';
import { FormCheckbox, type FormCheckboxProps } from './form-checkbox';
import { FormCheckboxCards, type FormCheckboxCardsProps } from './form-checkbox-cards';
import { FormDescription, type FormDescriptionProps } from './form-description';
import { FormError, type FormErrorProps } from './form-error';
import { FormField, type FormFieldProps } from './form-field';
import { FormInput, type FormInputProps } from './form-input';
import { FormInputGroup, type FormInputGroupProps } from './form-input-group';
import { FormFieldLabel, type FormLabelProps } from './form-label';
import { FormRadioCards, type FormRadioCardsProps } from './form-radio-cards';
import { FormRadioGroup, type FormRadioGroupProps } from './form-radio-group';
import { type FormProps, FormRoot } from './form-root';
import { FormTextarea, type FormTextareaProps } from './form-textarea';
import { FormToggleGroup, type FormToggleGroupProps } from './form-toggle-group';
import { FormSubmitContext } from './form.context';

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
