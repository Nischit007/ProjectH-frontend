import { useFile } from '@/hooks';
import { useEffect, useMemo, useState } from 'react';

interface IEntityImage {
  fullName?: string;
  profile?: string;
  size?: 'small' | 'medium' | 'large' | 'extralarge';
  className?: string;
}
export default function EntityImage({
  fullName,
  profile,
  size,
  className,
}: IEntityImage) {
  const [imageLoadError, setImageLoadError] = useState(false);
  const [file, setFile] = useState<string | undefined>('');
  const { getFileData } = useFile();
  const firstLetter = useMemo(() => {
    return fullName?.charAt(0);
  }, [fullName]);
  const showImagePlaceHolder = imageLoadError || !profile || !file;

  useEffect(() => {
    (async () => {
      if (!profile) return;
      const file = await getFileData(profile);
      if (!file) {
        setImageLoadError(true);
        return;
      }
      setFile(file);
    })();
  }, [profile]);

  const ImageSize = (() => {
    switch (size) {
      case 'extralarge':
        return 'h-32 w-32 text-lg';
      case 'large':
        return 'h-18 w-18 text-lg';
      case 'medium':
        return 'h-12 w-12 text-sm';
      default:
        return 'h-10 w-10 text-sm';
    }
  })();

  return (
    <>
      {showImagePlaceHolder ? (
        <div
          className={`flex ${ImageSize} cursor-pointer items-center justify-center bg-gray-100 font-medium text-gray-400 ${className} rounded-md`}
        >
          <span>{firstLetter?.toUpperCase() || 'U'}</span>
        </div>
      ) : (
        <div
          className={`${ImageSize} cursor-pointer overflow-hidden rounded-md ${className}`}
        >
          <img
            onError={() => {
              setImageLoadError(true);
            }}
            alt={fullName}
            className="h-full w-full object-cover"
            src={file}
          />
        </div>
      )}
    </>
  );
}
