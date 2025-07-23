import type React from 'react';

import type { FieldConfig } from 'formik';

export type SizeType = 'small' | 'middle' | 'large';

type FormikInputType = React.InputHTMLAttributes<undefined> &
  FieldConfig<undefined>;

export interface IInput extends FormikInputType {
  label?: string;
  isRequired?: boolean;
  inputSize?: SizeType;
  variant?: 'borderless' | 'outlined' | 'filled' | 'underlined';
  inputType?: 'text' | 'password';
  disabled?: boolean;
}
