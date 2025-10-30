import { useEffect, useMemo, useState } from 'react';
import { Select, type SelectProps } from 'antd';

import { type ISelectOption } from '@/interfaces';

interface MyTagProps {
  options: ISelectOption[];
  value: SelectProps['value'];
  onChange?: SelectProps['onChange']; // Callback when value changes
  styles?: React.CSSProperties;
  maxTagCount?: number;
  multipleValue?: boolean; // Enables multiple selection
  viewMode?: boolean; // Enables read-only mode
  size?: SelectProps['size'];
  placeholder?: string;
  disableDefaultSelect?: boolean;
}

export default function MyTag({
  options,
  onChange,
  value,
  multipleValue,
  styles,
  viewMode,
  maxTagCount,
  size,
  placeholder,
}: MyTagProps) {
  const [tempValue, setValue] = useState(value);
  // Memoized mapping of value to option for quick lookup.
  const optionsObject: Record<string, ISelectOption> = useMemo(() => {
    return options?.reduce(
      (prevVal, currentVal) => {
        const key =
          typeof currentVal?.value == 'number'
            ? String(currentVal?.value)
            : currentVal?.value;
        prevVal[key as string] = currentVal;
        return prevVal;
      },
      {} as Record<string, ISelectOption>
    );
  }, [options]);

  useEffect(() => {
    setValue(value);
  }, [value]);
  return (
    <Select
      showSearch
      value={tempValue}
      mode={multipleValue ? 'multiple' : undefined}
      onChange={(value, options) => {
        setValue(value);
        typeof onChange == 'function' && onChange(value, options);
      }}
      allowClear
      size={size || 'middle'}
      maxTagCount={maxTagCount}
      // Hide dropdown and icons if in view-only mode
      removeIcon={viewMode && null}
      suffixIcon={viewMode && null}
      open={viewMode ? false : undefined}
      style={styles}
      placeholder={placeholder || 'Select options'}
      // Custom label rendering inside the tag
      labelRender={(props) => {
        const currentOption = optionsObject[props?.value];
        return (
          <RenderLabel
            size={size}
            option={{
              label: props?.label,
              value: props?.value as string,
              color: currentOption?.color,
            }}
          />
        );
      }}
      // Custom option rendering in the dropdown
      optionRender={({ label, value }) => {
        const currentOption = optionsObject[value as string];
        return (
          <RenderLabel
            size={size}
            option={{
              label: label,
              value: value as string,
              color: currentOption?.color,
            }}
          />
        );
      }}
      options={options}
    />
  );
}

function RenderLabel({
  size,
  option,
}: {
  size: SelectProps['size'];
  option: ISelectOption;
}) {
  return (
    <div className="flex flex-1 items-center gap-2">
      {option?.color && (
        <div
          style={{
            backgroundColor: option?.color,
          }}
          className={`${size === 'small' ? 'h-1.5 w-1.5' : 'h-2 w-2'} rounded-full`}
        ></div>
      )}
      <span className={`${size === 'small' ? 'text-xs' : 'text-sm'}`}>
        {option?.label}
      </span>
    </div>
  );
}
