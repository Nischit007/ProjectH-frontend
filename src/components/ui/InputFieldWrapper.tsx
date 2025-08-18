import React from 'react';

export default function InputFieldWrapper({
  children,
  className,
  isRequired,
}: {
  children: React.ReactElement;
  className?: string;
  isRequired?: boolean;
}) {
  return (
    <div
      className={`${className} ${isRequired && 'border-l-2 border-l-red-800'} rounded-lg border border-gray-300 bg-white p-4`}
    >
      {children}
    </div>
  );
}
