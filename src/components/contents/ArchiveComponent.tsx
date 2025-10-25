import { useFilterContext } from '@/hooks';
import { AppIcon } from '@/interfaces';

import { MyButton } from '../ui';

export default function ArchiveComponent() {
  const { filter, setFilter } = useFilterContext();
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
      color="danger"
      variant={filter?.is_archive ? 'solid' : 'outlined'}
      iconType={AppIcon.ARCHIVE}
    />
  );
}
