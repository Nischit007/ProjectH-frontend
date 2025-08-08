import { useMemo, useState } from 'react';

interface IEntityCard {
  fullName?: string;
  subTitle?: string;
  description?: string;
  profile?: string;
  config?: {
    hideProfile?: boolean;
  };
}
export default function EntityCard({
  fullName,
  description,
  subTitle,
  config,
  profile,
}: IEntityCard) {
  const [imageLoadError, setImageLoadError] = useState(false);

  const firstLetter = useMemo(() => {
    return fullName?.charAt(0);
  }, [fullName]);
  const showImagePlaceHolder = imageLoadError || !profile;
  return (
    <div className="flex items-center gap-3">
      {!config?.hideProfile && (
        <>
          {showImagePlaceHolder ? (
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gray-100 text-sm font-medium text-gray-400">
              <span>{firstLetter}</span>
            </div>
          ) : (
            <div className="h-10 w-10 overflow-hidden rounded-md">
              <img
                onError={() => setImageLoadError(true)}
                alt={fullName}
                className="h-full w-full object-cover"
                src={profile}
              />
            </div>
          )}
        </>
      )}
      <div className="flex flex-col">
        {subTitle && (
          <span className="text-text-secondary text-xs">{subTitle}</span>
        )}
        <span className="text-text-primary text-sm font-medium whitespace-nowrap">
          {fullName}
        </span>
        {description && (
          <span className="text-text-secondary text-xs">{description}</span>
        )}
      </div>
    </div>
  );
}
