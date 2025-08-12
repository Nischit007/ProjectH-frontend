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
  const PdfIcon = getIconsHandler(AppIcon.PDF);
  const WordIcon = getIconsHandler(AppIcon.WORD);
  const FileIcon = getIconsHandler(AppIcon.FILE);

  const fileExtension = useMemo(() => {
    if (!fileName) return '';
    const parts = fileName.split('.');
    return parts.length > 1 ? parts.pop()?.toLowerCase() : '';
  }, [fileName]);

  const { Icon, color } = useMemo(() => {
    if (fileExtension === 'pdf') {
      return { Icon: PdfIcon, color: 'text-red-500' };
    }
    if (
      fileExtension === 'word' ||
      fileExtension === 'doc' ||
      fileExtension === 'docx'
    ) {
      return { Icon: WordIcon, color: 'text-blue-500' };
    }
    return { Icon: FileIcon, color: 'text-gray-500' };
  }, [fileExtension]);

  return (
    <div className="flex items-center gap-3">
      {!config?.hideIcon && (
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-md bg-gray-50 text-lg ${color}`}
        >
          <Icon />
        </div>
      )}
      <div className="flex flex-col">
        <span className="text-text-primary text-sm font-medium whitespace-nowrap">
          {title || 'Untitled'}
        </span>
        {fileName && (
          <span className="text-text-secondary text-xs">{fileName}</span>
        )}
      </div>
    </div>
  );
}
