import { useMemo } from 'react';
import { FaFileImage } from 'react-icons/fa';
import { FaFilePdf } from "react-icons/fa6";
import { FaFileWord } from 'react-icons/fa';


interface IFileCard {
  fileName?: string;      
  title?: string;         
  config?: {
    hideIcon?: boolean;
  };
}


export default function DocumentCard({
  fileName,
  title,
  config
}: IFileCard) {
  
 
  const fileExtension = useMemo(() => {
    if (!fileName) return '';
    const parts = fileName.split('.');
    return parts.length > 1 ? parts.pop()?.toLowerCase() : '';
  }, [fileName]);

 
  const { Icon, color } = useMemo(() => {
    if (fileExtension === 'pdf' || fileExtension === 'pdf') {
      return { Icon: FaFilePdf, color: 'text-red-500' };
    }
    if (fileExtension === 'word' || fileExtension === 'doc' || fileExtension === 'docx') {
      return { Icon: FaFileWord, color: 'text-blue-500' };
    }
    return { Icon: FaFileImage, color: 'text-gray-500' };
  }, [fileExtension]);

  return (
    <div className="flex items-center gap-3">
      {!config?.hideIcon && (
        <div className={`flex h-10 w-10 items-center justify-center rounded-md bg-gray-100 text-lg ${color}`}>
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
