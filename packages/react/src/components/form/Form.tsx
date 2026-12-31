'use client';

import { Button } from '../Button';
import { FormAutocomplete, type FormAutocompleteProps } from './FormAutocomplete';
import { FormCheckbox, type FormCheckboxProps } from './FormCheckbox';
import { FormCheckboxCards, type FormCheckboxCardsProps } from './FormCheckboxCards';
import { FormCheckboxGroup, type FormCheckboxGroupProps } from './FormCheckboxGroup';
import { FormDescription, type FormDescriptionProps } from './FormDescription';
import { FormError, type FormErrorProps } from './FormError';
import { FormField, type FormFieldProps } from './FormField';
import { FormFieldset, type FormFieldsetProps } from './FormFieldset';
import { FormInput, type FormInputProps } from './FormInput';
import { FormInputGroup, type FormInputGroupProps } from './FormInputGroup';
import { FormLabel, type FormLabelProps } from './FormLabel';
import { FormRadioCards, type FormRadioCardsProps } from './FormRadioCards';
import { FormRadioGroup, type FormRadioGroupProps } from './FormRadioGroup';
import { type FormProps, FormRoot } from './FormRoot';
import { FormSelect, type FormSelectProps } from './FormSelect';
import { FormSwitch, type FormSwitchProps } from './FormSwitch';
import { FormTextarea, type FormTextareaProps } from './FormTextarea';
import { FormToggleGroup, type FormToggleGroupProps } from './FormToggleGroup';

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
