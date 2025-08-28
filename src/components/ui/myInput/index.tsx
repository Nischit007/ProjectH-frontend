import {
  DatePicker,
  Input,
  InputNumber,
  Radio,
  Checkbox,
  TimePicker,
  Upload,
} from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { useField } from 'formik';
import dayjs from 'dayjs';

import type { IInput } from '../interface';
import SelectInput from './SelectInput';
import { dateFormatter } from '@/utils';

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
  const className = `${props?.className || ''} bg-transparent`;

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
            format={'hh:mm'}
            status={isError ? 'error' : undefined}
            size={inputSize}
            needConfirm={false}
            variant={variant}
            className={className}
            value={field?.value ? dayjs(`2024-05-08 ${field?.value}`) : null} // Ensure correct value
            onChange={(date, dateString) => {
              console.log({ date, dateString });
              handleChange(dateString);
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
              {field?.value}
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
            className={className}
            options={props?.radioOptions}
          />
        );
      case 'checkbox':
        return (
          <Checkbox
            disabled={props?.disabled}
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
          <Upload
            name={props?.name || 'file'}
            multiple={props?.multiple || false}
            beforeUpload={() => false}
            fileList={field?.value || []}
            className={className}
            onChange={({ fileList }) => {
              handleChange(fileList);
            }}
            maxCount={props?.maxCount}
            accept={props?.accept}
          >
            <button
              type="button"
              className="flex items-center gap-1 rounded border px-3 py-2 hover:border-blue-500"
            >
              <UploadOutlined /> {props?.buttonText || 'Click to Upload'}
            </button>
          </Upload>
        );
      default:
        if (isViewMode) {
          return (
            <div className="rounded-sm bg-gray-100 p-2 px-3 text-sm">
              {field?.value}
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
