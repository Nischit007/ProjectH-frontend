import { useEffect } from 'react';

import { useFilterContext } from '@/hooks';

import { MoreOptionMenu } from '../ui';
import { AppIcon } from '@/interfaces';

export default function ArchiveComponent({
  otherMenu,
}: {
  otherMenu?: {
    label: string;
    hide?: boolean;
    onClick: () => void;
  }[];
}) {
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
    <MoreOptionMenu
      iconType={AppIcon.VERTICAL_DOT}
      menu={[
        {
          label: filter?.is_archive ? 'View Archive' : 'View unarchive',
          onClick: () => {
            setFilter({
              ...filter,
              is_archive: !filter?.is_archive,
            });
          },
        },
        ...(otherMenu || []),
      ]}
    />
  );
}
