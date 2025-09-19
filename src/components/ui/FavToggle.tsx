import { AppIcon } from '@/interfaces';
import { getIconsHandler } from '@/utils';
import React, { useState } from 'react';

export default function FavToggle({
  isFav,
  onChange,
}: {
  isFav?: boolean;
  onChange?: (state: boolean) => void;
}) {
  const [isCheck, setCheck] = useState(isFav);
  const FavFillIcon = getIconsHandler(AppIcon.STAR_FILL);
  const FavOutlineIcon = getIconsHandler(AppIcon.STAR_OUTLINE);

  return (
    <div
      className="cursor-pointer text-base"
      onClick={() => {
        setCheck((e) => {
          typeof onChange == 'function' && onChange(!e);
          return !e;
        });
      }}
    >
      {isCheck ? (
        <FavFillIcon className="text-lg text-yellow-400" />
      ) : (
        <FavOutlineIcon className="text-text-secondary" />
      )}
    </div>
  );
}
