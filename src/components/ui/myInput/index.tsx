import {
  DatePicker,
  Input,
  InputNumber,
  Radio,
  Checkbox,
  TimePicker,
} from 'antd';
import { useField } from 'formik';
import dayjs from 'dayjs';
import ReactQuill from 'react-quill-new';

import { dateFormatter } from '@/utils';

import type { IInput } from '../interface';
import SelectInput from './SelectInput';
import FileUpload from './FileUpload';

const { RangePicker } = DatePicker;

function MyInput({
  isRequired,
  label,
  inputType,
  onChange,
  isViewMode,
  ...props
}: IInput) {
  const [field, meta, helpers] = useField(props);
  const isError = meta.touched && typeof meta?.error === 'string';

  const shouldShowLabel = label && inputType !== 'checkbox';
  const inputSize = props.inputSize ? props?.inputSize : 'middle';
  const variant = props.variant ? props?.variant : 'outlined';
  const handleChange = (value: any) => {
    helpers.setTouched(true);
    helpers.setValue(value);
    typeof onChange == 'function' && onChange(value);
  };
  const className = `${props?.className || ''}  bg-transparent`;
  const dateRangeValue = (): undefined | [dayjs.Dayjs, dayjs.Dayjs] => {
    if (!(field?.value?.[0] || field?.value?.[1])) {
      return undefined;
    } else {
      return [dayjs(field?.value[0]), dayjs(field?.value[1])];
    }
  };
  const InputComponent = () => {
    switch (inputType) {
      case 'date':
        if (isViewMode) {
          return (
            <div className="rounded-sm bg-gray-100 p-2 px-3 text-sm">
              {dateFormatter(field?.value, {
                showTime: props?.showTime,
              })}
            </div>
          );
        }
        return (
          <DatePicker
            minDate={props?.minDate ? dayjs(props?.minDate) : undefined}
            maxDate={props?.maxDate ? dayjs(props?.maxDate) : undefined}
            status={isError ? 'error' : undefined}
            size={inputSize}
            variant={variant}
            needConfirm={false}
            className={className}
            value={field?.value ? dayjs(field.value) : null} // Ensure correct value
            showTime={props?.showTime}
            onChange={(date, dateString) => {
              handleChange(dateString?.toString());
            }}
          />
        );
      case 'date-range':
        if (isViewMode) {
          return (
            <div className="rounded-sm bg-gray-100 p-2 px-3 text-sm">
              {dateFormatter(field?.value, {
                showTime: props?.showTime,
              })}
            </div>
          );
        }

        return (
          <RangePicker
            minDate={props?.minDate ? dayjs(props?.minDate) : undefined}
            maxDate={props?.maxDate ? dayjs(props?.maxDate) : undefined}
            status={isError ? 'error' : undefined}
            size={inputSize}
            variant={variant}
            needConfirm={false}
            value={dateRangeValue()}
            className={className}
            onChange={(date, dateString) => {
              handleChange(dateString);
            }}
          />
        );
      case 'time':
        if (isViewMode) {
          return (
            <div className="rounded-sm bg-gray-100 p-2 px-3 text-sm">
              {dateFormatter(field?.value, {
                hideDate: true,
              })}
            </div>
          );
        }
        return (
          <TimePicker
            format={'HH:mm'}
            status={isError ? 'error' : undefined}
            size={inputSize}
            needConfirm={false}
            variant={variant}
            className={className}
            value={field?.value ? dayjs(`2024-05-08 ${field?.value}`) : null} // Ensure correct value
            onChange={(date, dateString) => {
              handleChange(dateString);
            }}
          />
        );
      case 'text-editor':
        const modules = {
          toolbar: [['bold', 'italic']],
        };

        const formats = ['bold', 'italic'];
        return (
          <ReactQuill
            className="my-quill"
            theme="snow"
            modules={modules}
            formats={formats}
            value={field?.value}
            onChange={(value) => {
              handleChange(value);
            }}
          />
        );
      case 'password':
        return (
          <Input.Password
            {...field}
            placeholder={props?.placeholder}
            status={isError ? 'error' : undefined}
            size={inputSize}
            variant={variant}
            className={className}
            onChange={(e) => handleChange(e.target.value)}
          />
        );
      case 'number':
        if (isViewMode) {
          return (
            <div className="rounded-sm bg-gray-100 p-2 px-3 text-sm">
              {field?.value}
            </div>
          );
        }
        return (
          <InputNumber
            {...field}
            addonAfter={props?.addonAfter}
            addonBefore={props?.addonBefore}
            inputMode={props?.inputMode}
            disabled={props?.disabled}
            variant={variant}
            autoFocus={props?.autoFocus}
            status={isError ? 'error' : undefined}
            placeholder={props?.placeholder}
            size={inputSize}
            className={className}
            style={props?.style}
            onChange={(e) => {
              handleChange(e);
            }}
          />
        );
      case 'text-area':
        if (isViewMode) {
          return (
            <div className="rounded-sm bg-gray-100 p-2 px-3 text-sm">
              {field?.value || 'N/A'}
            </div>
          );
        }
        return (
          <Input.TextArea
            {...field}
            className={className}
            status={isError ? 'error' : undefined}
            size={inputSize}
            autoSize={props?.autoSize}
            variant={variant}
            placeholder={props?.placeholder}
            onChange={(e) => handleChange(e.target.value)}
          />
        );
      case 'select':
        return (
          <SelectInput
            isViewMode={isViewMode}
            isRequired={isRequired}
            inputSize={inputSize}
            onChange={(e) => handleChange(e)}
            {...props}
          />
        );
      case 'radio':
        return (
          <Radio.Group
            value={field?.value}
            onChange={(e) => {
              e?.stopPropagation();
              handleChange(e?.target?.value);
            }}
            disabled={isViewMode || props?.disabled}
            size={inputSize}
            className={className}
            options={props?.radioOptions}
          />
        );
      case 'checkbox-group':
        return (
          <Checkbox.Group
            value={field?.value}
            onChange={(e) => {
              handleChange(e);
            }}
            disabled={isViewMode || props?.disabled}
            className={className}
            options={props?.radioOptions}
          />
        );
      case 'checkbox':
        return (
          <Checkbox
            disabled={props?.disabled || isViewMode}
            checked={field?.value}
            onChange={() => {
              handleChange(!field?.value);
            }}
          >
            {label}
          </Checkbox>
        );
      case 'upload':
        return (
          <FileUpload
            isViewMode={isViewMode}
            isRequired={isRequired}
            inputSize={inputSize}
            onChange={(e) => handleChange(e)}
            {...props}
          />
        );
      default:
        if (isViewMode) {
          return (
            <div className="rounded-sm bg-gray-100 p-2 px-3 text-sm">
              {field?.value || 'N/A'}
            </div>
          );
        }
        return (
          <Input
            {...field}
            placeholder={props?.placeholder}
            className={` ${inputSize == 'small' ? 'h-[27px] text-sm' : inputSize == 'middle' ? 'h-[32px]' : ''} rounded-md border-[#D8D8D9] bg-transparent hover:border-blue-500`}
            status={isError ? 'error' : undefined}
            size={inputSize}
            disabled={props?.disabled}
            variant={variant}
            onChange={(e) => handleChange(e.target.value)}
          />
        );
    }
  };

  return (
    <div className="flex w-full flex-col gap-2">
      {shouldShowLabel && (
        <label className="text-sm">
          {label}{' '}
          {isRequired && !isViewMode && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="flex flex-col gap-1">
        {InputComponent()}
        {isError && (
          <span className="text-[0.8rem] text-red-500">{meta.error}</span>
        )}
      </div>
    </div>
  );
}

export default MyInput;
