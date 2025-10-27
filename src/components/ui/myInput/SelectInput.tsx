import { useEffect, useState } from 'react';
import Select, { type Props } from 'react-select';
import Creatable from 'react-select/creatable';
import { useField } from 'formik';

import type { ISelectOption } from '@/interfaces';

import type { IInput } from '../interface';

export default function SelectInput({
  options,
  placeholder,
  isCreatable,
  inputSize,
  isViewMode,
  ...props
}: IInput) {
  const [field, meta, helpers] = useField(props);
  const isError = meta.touched && typeof meta?.error === 'string';
  const hasMultipleValues = Array.isArray(field?.value);
  const [cacheOptions, setOptions] = useState(options);

  useEffect(() => {
    setOptions(options);
  }, [options]);

  const getSelectedValue = (): ISelectOption | ISelectOption[] | void => {
    let value: any;
    if (field?.value == undefined || field?.value == null) return undefined;
    if (hasMultipleValues) {
      value = field?.value?.map((e: any) => {
        const optionDetails = cacheOptions?.find((_e) => _e?.value == e);
        return {
          label: optionDetails ? optionDetails?.label : e,
          value: optionDetails ? optionDetails?.value : e,
        };
      });
    } else {
      value = cacheOptions?.find((e) => {
        return e?.value == field.value;
      }) || {
        label: field?.value,
        value: field?.value,
      };
    }
    return value;
  };

  const onCreateChange = async (value: any) => {
    setOptions((e) => [
      ...(e || []),
      {
        label: value,
        value: value,
      },
    ]);
    const tempValues = [...(field?.value || []), value];
    helpers?.setValue(hasMultipleValues ? tempValues : value);
  };

  const SelectProps: Props = {
    isMulti: hasMultipleValues,
    isDisabled: props?.disabled,
    className: 'react-select-container',
    classNamePrefix: 'custom-react-select',
    value: getSelectedValue() || (hasMultipleValues ? [] : ''),
    options: cacheOptions?.map((e) => ({
      label: e?.label,
      value: e?.value,
      ...(e?.options?.length
        ? {
            options: e?.options?.map((_e) => ({
              label: _e?.label,
              value: _e?.value,
            })),
          }
        : {}),
    })),
    name: props?.name,
    placeholder:
      placeholder || (hasMultipleValues ? 'Select options' : 'Select option'),
    onChange: (newValue: any) => {
      helpers?.setTouched(true, true);
      if (Array.isArray(newValue)) {
        helpers.setValue(newValue?.map((e) => e?.value));
      } else {
        helpers.setValue(newValue?.value);
      }
    },
    onFocus: () => {
      helpers?.setTouched(true);
    },
    styles: {
      control: (provided: any, state: any) => ({
        ...provided,
        border: isError
          ? '1px solid red'
          : state.isFocused
            ? '1px solid #3454d1'
            : '1px solid #e5e7eb',
        borderRadius: '4px',
        boxShadow: 'none',
        minHeight:
          inputSize === 'small'
            ? '30px'
            : inputSize === 'middle'
              ? '35px'
              : '40px',
        borderColor: '#e5e7eb',
        '&:hover': {
          borderColor: '#3454d1',
        },
      }),
      valueContainer: (provided: any) => ({
        ...provided,
        padding: '0 10px',
        fontSize:
          inputSize === 'small'
            ? '12px'
            : inputSize === 'middle'
              ? '14px'
              : '16px',
      }),
      input: (provided: any) => ({
        ...provided,
        margin: '0px',
        outline: 'none',
        boxShadow: 'none',
      }),
      placeholder: (provided: any) => ({
        ...provided,
        whiteSpace: 'nowrap',
        color: '#cecece',
      }),
      indicatorSeparator: (state: any) => ({
        ...state,
        display: 'none',
        padding: '0px 0px',
      }),

      clearIndicator: (state: any) => ({
        ...state,
        padding: '0px 0px',
      }),
      dropdownIndicator: (state: any) => ({
        ...state,
        padding: '0px 5px',
      }),
      indicatorsContainer: (provided: any) => ({
        ...provided,
        padding: '0px 0px',
      }),
      menuPortal: (base: any) => ({ ...base, zIndex: 9999 }),
    },
  };

  if (isViewMode) {
    const selectedValue = getSelectedValue();
    if (Array.isArray(selectedValue) && hasMultipleValues) {
      return (
        <div className="flex flex-wrap items-center gap-1">
          {Array.isArray(selectedValue) && selectedValue?.length ? (
            selectedValue?.map((e, key) => {
              return (
                <div
                  key={key}
                  className="rounded-sm bg-gray-100 p-2 px-3 text-sm"
                >
                  {e?.label || 'N/A'}
                </div>
              );
            })
          ) : (
            <div className="w-full rounded-sm bg-gray-100 p-2 px-3 text-sm">
              N/A
            </div>
          )}
        </div>
      );
    } else {
      return (
        <div className="rounded-sm bg-gray-100 p-2 px-3 text-sm">
          {!Array.isArray(selectedValue)
            ? selectedValue?.label || 'N/A'
            : 'N/A'}
        </div>
      );
    }
  }

  if (isCreatable) {
    return (
      <Creatable
        name={props?.name}
        onCreateOption={onCreateChange}
        placeholder={placeholder || 'Select options'}
        {...SelectProps}
      />
    );
  }

  return (
    <Select
      name={props?.name}
      placeholder={placeholder || 'Select options'}
      {...SelectProps}
    />
  );
}
