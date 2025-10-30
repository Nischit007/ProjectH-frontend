import React from 'react';

interface IPageLayout {
  children: React.ReactElement;
  title?: {
    moduleName?: string;
    pageName?: string;
  };
  rightChildren?: React.ReactElement;
}

export default function PageLayout({
  children,
  rightChildren,
  title,
}: IPageLayout) {
  return (
    <div className="hide-scrollbar flex h-full w-full flex-col overflow-scroll">
      <div className="flex min-h-[70px] items-center justify-between bg-white px-4 py-5">
        <div
          className={`flex items-center ${title?.pageName && 'divide-layout-border divide-x'}`}
        >
          <h1 className={`pr-3 text-lg font-medium`}>{title?.moduleName}</h1>
          <h2 className="pl-3 text-lg">{title?.pageName}</h2>
        </div>
        {rightChildren && <div>{rightChildren}</div>}
      </div>
      <div className="hide-scrollbar h-full w-full overflow-scroll p-4">
        {children}
      </div>
    </div>
  );
}
