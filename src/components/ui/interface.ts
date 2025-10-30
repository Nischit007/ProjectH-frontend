import type React from 'react';

import type { FieldConfig } from 'formik';
import type { ISelectOption } from '@/interfaces';

export type SizeType = 'small' | 'middle' | 'large';

type FormikInputType = React.InputHTMLAttributes<undefined> &
  FieldConfig<undefined>;

export interface IInput extends FormikInputType {
  isViewMode?: boolean;
  label?: string;
  isRequired?: boolean;
  inputSize?: SizeType;
  variant?: 'borderless' | 'outlined' | 'filled' | 'underlined';
  minDate?: Date;
  maxDate?: Date;
  showTime?: boolean;
  autoSize?: boolean;
  addonBefore?: string;
  addonAfter?: string;
  isCreatable?: boolean;
  renderImage?: boolean;
  inputType?:
    | 'text'
    | 'date'
    | 'password'
    | 'search'
    | 'text-area'
    | 'select'
    | 'radio'
    | 'checkbox-group'
    | 'otp'
    | 'number'
    | 'switch'
    | 'checkbox'
    | 'time'
    | 'phone'
    | 'date-range'
    | 'upload'
    | 'text-editor';
  accept?: string;
  multiple?: boolean;
  options?: ISelectOption[];
  radioOptions?: { label: string; value: any }[];
  disabled?: boolean;
  buttonText?: string;
  maxCount?: number;
}
