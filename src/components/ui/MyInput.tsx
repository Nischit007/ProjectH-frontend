import { Input } from 'antd';
import { useField } from 'formik';
import type { IInput } from './interface';

function MyInput({ isRequired, label, inputType, onChange, ...props }: IInput) {
  const [field, meta, helpers] = useField(props);
  const isError = meta.touched && typeof meta?.error === 'string';

  const shouldShowLabel = label;
  const inputSize = props.inputSize ? props?.inputSize : 'large';
  const variant = props.variant ? props?.variant : 'outlined';
  const handleChange = (value: any) => {
    helpers.setTouched(true);
    helpers.setValue(value);
    typeof onChange == 'function' && onChange(value);
  };

  const InputComponent = () => {
    switch (inputType) {
      case 'password':
        return (
          <Input.Password
            {...field}
            placeholder={props?.placeholder}
            status={isError ? 'error' : undefined}
            size={inputSize}
            variant={variant}
            className={'bg-transparent'}
            onChange={(e) => handleChange(e.target.value)}
          />
        );
      default:
        return (
          <Input
            {...field}
            placeholder={props?.placeholder}
            className={` ${inputSize == 'small' ? ' h-[27px] text-sm' : inputSize == 'middle' ? 'h-[32px]' : ''} rounded-md border-[#D8D8D9] bg-transparent hover:border-blue-500`}
            status={isError ? 'error' : undefined}
            size={inputSize}
            variant={variant}
            onChange={(e) => handleChange(e.target.value)}
          />
        );
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {shouldShowLabel && (
        <label className="text-sm">
          {label} {isRequired && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="flex flex-col gap-1">
        {InputComponent()}
        {isError && (
          <span className="text-red-500 text-[0.8rem]">{meta.error}</span>
        )}
      </div>
    </div>
  );
}

export default MyInput;
