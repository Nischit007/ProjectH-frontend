import React from 'react';

export default function CareplanCard({
  title,
  children,
}: {
  children: React.ReactElement;
  title: string;
}) {
  return (
    <div className="border-brand-blue bg-brand-blue/5 border">
      <div className="bg-[#3454d1] p-2 px-3">
        <h3 className="text-sm font-medium text-white">{title}</h3>
      </div>
      <div className="p-2 px-3">{children}</div>
    </div>
  );
}
