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

  function trimFileName(name: string, maxLength = 10): string {
    if (name.length <= maxLength) return name;

    const extensionIndex = name.lastIndexOf('.');
    const extension = extensionIndex !== -1 ? name.slice(extensionIndex) : '';
    const baseName =
      extensionIndex !== -1 ? name.slice(0, extensionIndex) : name;

    // Show first and last parts, hide middle with "..."
    const start = baseName.slice(0, 7);
    const end = baseName.slice(-4);

    return `${start}...${end}${extension}`;
  }
  const { text, badgeBgColor } = useMemo(() => {
    if (fileExtension === 'pdf') {
      return {
        text: 'PDF',
        badgeBgColor: 'bg-red-500',
      };
    }
    if (
      fileExtension === 'word' ||
      fileExtension === 'doc' ||
      fileExtension === 'docx'
    ) {
      return {
        text: 'DOCX',
        badgeBgColor: 'bg-blue-500',
      };
    }
    return {
      text: fileExtension?.toUpperCase(),
      badgeBgColor: 'bg-gray-500',
    };
  }, [fileExtension]);

  return (
    <div className="flex items-center gap-3">
      {!config?.hideIcon && (
        <div className="relative">
          <FileIcon className="h-8 w-8 text-gray-200" />
          {text && (
            <span
              className={`absolute top-4 ${badgeBgColor} px-1 py-0.5 text-[10px] font-medium whitespace-nowrap text-white`}
            >
              {text}
            </span>
          )}
        </div>
      )}
      <div className="flex flex-col">
        <span className="text-text-primary text-sm font-medium whitespace-nowrap">
          {trimFileName(title || '')}
        </span>
      </div>
    </div>
  );
}
