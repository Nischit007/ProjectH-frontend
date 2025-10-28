import { useFilterContext } from '@/hooks';
import { AppIcon } from '@/interfaces';

import { MyButton } from '../ui';
import { useEffect } from 'react';

export default function ArchiveComponent() {
  const { filter, setFilter } = useFilterContext();
  useEffect(() => {
    return () => {
      setFilter({
        ...filter,
        is_archive: false,
      });
    };
  }, []);
  return (
    <MyButton
      onClick={() =>
        setFilter({
          ...filter,
          is_archive: !filter?.is_archive,
        })
      }
      title="Archive"
      size="middle"
      name={filter?.is_archive ? 'Archive' : 'Unarchive'}
      color="danger"
      variant={filter?.is_archive ? 'solid' : 'outlined'}
      iconType={AppIcon.ARCHIVE}
    />
  );
}
