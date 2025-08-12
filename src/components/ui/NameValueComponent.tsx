import React from 'react';

export default function NameValueComponent({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="uppercase">{label}</span>
      <span>{value}</span>
    </div>
  );
}
