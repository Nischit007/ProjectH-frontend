import React from 'react';

export default function NameValueComponent({
  label,
  value,
  children,
}: {
  label: string;
  value: string | number;
  children?: React.ReactElement;
}) {
  return (
    <div className="flex flex-col">
      <span className="text-text-secondary text-xs font-medium uppercase">
        {label}
      </span>
      <div className="flex items-center gap-2">
        <span className="text-sm">{value}</span>
        {children && children}
      </div>
    </div>
  );
}
