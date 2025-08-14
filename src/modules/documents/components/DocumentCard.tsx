import { useMemo } from 'react';
import { getIconsHandler } from '@/utils';
import { AppIcon } from '@/interfaces';

interface IFileCard {
  fileName?: string;
  title?: string;
  config?: {
    hideIcon?: boolean;
  };
}

export default function DocumentCard({ fileName, title, config }: IFileCard) {
  const FileIcon = getIconsHandler(AppIcon.FILE);

  const fileExtension = useMemo(() => {
    if (!fileName) return '';
    const parts = fileName.split('.');
    return parts.length > 1 ? parts.pop()?.toLowerCase() : '';
  }, [fileName]);

  const { text, badgeBgColor } = useMemo(() => {
    if (fileExtension === 'pdf') {
      return { 
        text: 'PDF',
        badgeBgColor: 'bg-red-500'
      };
    }
    if (
      fileExtension === 'word' ||
      fileExtension === 'doc' ||
      fileExtension === 'docx'
    ) {
      return { 
        text: 'DOCX',
        badgeBgColor: 'bg-blue-500'
      };
    }
    return { 
      text: '',
      badgeBgColor: 'bg-gray-500'
    };
  }, [fileExtension]);

  return (
    <div className="flex items-center gap-3">
      {!config?.hideIcon && (
        <div className="relative">
          <FileIcon className='h-10 w-10 text-gray-200' />
          {text && (
            <span className={`
              absolute 
              top-4
              ${badgeBgColor}
              text-white 
              font-medium 
              px-1 
              py-0.5 
              text-[8px] 
              whitespace-nowrap
            `}>
              {text}
            </span>
          )}
        </div>
      )}
       <div className="flex flex-col">
 <span className="text-text-primary text-sm font-medium whitespace-nowrap">
          {title}
        </span>
        {fileName && (
          <span className="text-text-secondary text-xs">{fileName}</span>
        )}
      </div>
    </div>
  );
}