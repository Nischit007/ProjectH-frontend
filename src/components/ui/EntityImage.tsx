import { useMemo, useState } from 'react';

interface IEntityImage {
  fullName?: string;
  profile?: string;
  size?: 'small' | 'medium' | 'large' | 'extralarge';
}
export default function EntityImage({ fullName, profile, size }: IEntityImage) {
  const [imageLoadError, setImageLoadError] = useState(false);

  const firstLetter = useMemo(() => {
    return fullName?.charAt(0);
  }, [fullName]);
  const showImagePlaceHolder = imageLoadError || !profile;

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
          className={`flex ${ImageSize} items-center justify-center rounded-md bg-gray-100 font-medium text-gray-400`}
        >
          <span>{firstLetter}</span>
        </div>
      ) : (
        <div className={`${ImageSize} overflow-hidden rounded-md`}>
          <img
            onError={() => setImageLoadError(true)}
            alt={fullName}
            className="h-full w-full object-cover"
            src={profile}
          />
        </div>
      )}
    </>
  );
}
