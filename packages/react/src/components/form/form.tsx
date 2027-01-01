'use client';

import { Button } from '../button';
import { FormAutocomplete, type FormAutocompleteProps } from './form-autocomplete';
import { FormCheckbox, type FormCheckboxProps } from './form-checkbox';
import { FormCheckboxCards, type FormCheckboxCardsProps } from './form-checkbox-cards';
import { FormCheckboxGroup, type FormCheckboxGroupProps } from './form-checkbox-group';
import { FormDescription, type FormDescriptionProps } from './form-description';
import { FormError, type FormErrorProps } from './form-error';
import { FormField, type FormFieldProps } from './form-field';
import { FormFieldset, type FormFieldsetProps } from './form-fieldset';
import { FormInput, type FormInputProps } from './form-input';
import { FormInputGroup, type FormInputGroupProps } from './form-input-group';
import { FormLabel, type FormLabelProps } from './form-label';
import { FormRadioCards, type FormRadioCardsProps } from './form-radio-cards';
import { FormRadioGroup, type FormRadioGroupProps } from './form-radio-group';
import { type FormProps, FormRoot } from './form-root';
import { FormSelect, type FormSelectProps } from './form-select';
import { FormSwitch, type FormSwitchProps } from './form-switch';
import { FormTextarea, type FormTextareaProps } from './form-textarea';
import { FormToggleGroup, type FormToggleGroupProps } from './form-toggle-group';

/** Binds the controls to React Hook Form: their values, labels and error messages. */
const Form = Object.assign(FormRoot, {
  Autocomplete: FormAutocomplete,
  Button,
  Checkbox: FormCheckbox,
  CheckboxCards: FormCheckboxCards,
  CheckboxGroup: FormCheckboxGroup,
  Description: FormDescription,
  Error: FormError,
  Field: FormField,
  Fieldset: FormFieldset,
  Input: FormInput,
  InputGroup: FormInputGroup,
  Label: FormLabel,
  RadioCards: FormRadioCards,
  RadioGroup: FormRadioGroup,
  Select: FormSelect,
  Switch: FormSwitch,
  Textarea: FormTextarea,
  ToggleGroup: FormToggleGroup,
});

export { Form };
export type {
  FormAutocompleteProps,
  FormCheckboxCardsProps,
  FormCheckboxGroupProps,
  FormCheckboxProps,
  FormDescriptionProps,
  FormErrorProps,
  FormFieldProps,
  FormFieldsetProps,
  FormInputGroupProps,
  FormInputProps,
  FormLabelProps,
  FormProps,
  FormRadioCardsProps,
  FormRadioGroupProps,
  FormSelectProps,
  FormSwitchProps,
  FormTextareaProps,
  FormToggleGroupProps,
};
