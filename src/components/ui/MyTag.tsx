import { useMemo } from 'react';
import { Select } from 'antd';
import type { SelectProps } from 'antd';

import type { Colors } from '@/interfaces';

interface Option {
  label: React.ReactNode;
  value: string | number;
  color?: Colors;
}
interface MyTagProps {
  options: Option[];
  value: SelectProps['value'];
  onChange?: SelectProps['onChange']; // Callback when value changes
  styles?: React.CSSProperties;
  maxTagCount?: number;
  multipleValue?: boolean; // Enables multiple selection
  viewMode?: boolean; // Enables read-only mode
}

export default function MyTag({
  options,
  onChange,
  value,
  multipleValue,
  styles,
  viewMode,
  maxTagCount,
}: MyTagProps) {
  // Memoized mapping of value to option for quick lookup.
  const optionsObject: Record<string, Option> = useMemo(() => {
    return options?.reduce(
      (prevVal, currentVal) => {
        const key =
          typeof currentVal?.value == 'number'
            ? String(currentVal?.value)
            : currentVal?.value;
        prevVal[key] = currentVal;
        return prevVal;
      },
      {} as Record<string, Option>
    );
  }, [options]);

  return (
    <Select
      value={value}
      mode={multipleValue ? 'multiple' : undefined}
      onChange={onChange}
      size="middle"
      maxTagCount={maxTagCount}
      // Hide dropdown and icons if in view-only mode
      removeIcon={viewMode && null}
      suffixIcon={viewMode && null}
      open={viewMode ? false : undefined}
      style={styles}
      // Custom label rendering inside the tag
      labelRender={(props) => {
        const currentOption = optionsObject[props?.value];
        return (
          <RenderLabel
            label={props?.label}
            value={props?.value}
            color={currentOption?.color}
          />
        );
      }}
      // Custom option rendering in the dropdown
      optionRender={({ label, value }) => {
        const currentOption = optionsObject[value as string];
        return (
          <RenderLabel
            label={label}
            value={value as string}
            color={currentOption?.color}
          />
        );
      }}
      options={options}
    />
  );
}

function RenderLabel({ label, color }: Option) {
  return (
    <div className="flex items-center gap-2">
      {color && (
        <div
          style={{
            backgroundColor: color,
          }}
          className="h-2 w-2 rounded-full"
        ></div>
      )}
      <span>{label}</span>
    </div>
  );
}
