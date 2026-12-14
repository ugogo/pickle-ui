'use client';

import { Button } from '../Button';
import { FormAutocomplete, type FormAutocompleteProps } from './FormAutocomplete';
import { FormCheckbox, type FormCheckboxProps } from './FormCheckbox';
import { FormCheckboxGroup, type FormCheckboxGroupProps } from './FormCheckboxGroup';
import { FormDescription, type FormDescriptionProps } from './FormDescription';
import { FormError, type FormErrorProps } from './FormError';
import { FormField, type FormFieldProps } from './FormField';
import {
  FormGroupField,
  type FormGroupFieldItemProps,
  type FormGroupFieldProps,
} from './FormGroupField';
import { FormInput, type FormInputProps } from './FormInput';
import { FormInputGroup, type FormInputGroupProps } from './FormInputGroup';
import { FormLabel, type FormLabelProps } from './FormLabel';
import { FormRadioGroup, type FormRadioGroupProps } from './FormRadioGroup';
import { type FormProps, FormRoot } from './FormRoot';
import { FormSelect, type FormSelectProps } from './FormSelect';
import { FormSwitch, type FormSwitchProps } from './FormSwitch';
import { FormTextarea, type FormTextareaProps } from './FormTextarea';

const Form = Object.assign(FormRoot, {
  Autocomplete: FormAutocomplete,
  Button,
  Checkbox: FormCheckbox,
  CheckboxGroup: FormCheckboxGroup,
  Description: FormDescription,
  Error: FormError,
  Field: FormField,
  GroupField: FormGroupField,
  Input: FormInput,
  InputGroup: FormInputGroup,
  Label: FormLabel,
  RadioGroup: FormRadioGroup,
  Select: FormSelect,
  Switch: FormSwitch,
  Textarea: FormTextarea,
});

export { Form };
export type {
  FormAutocompleteProps,
  FormCheckboxGroupProps,
  FormCheckboxProps,
  FormDescriptionProps,
  FormErrorProps,
  FormFieldProps,
  FormGroupFieldItemProps,
  FormGroupFieldProps,
  FormInputGroupProps,
  FormInputProps,
  FormLabelProps,
  FormProps,
  FormRadioGroupProps,
  FormSelectProps,
  FormSwitchProps,
  FormTextareaProps,
};
