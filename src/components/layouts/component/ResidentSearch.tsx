import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Input } from 'antd';

import { AppIcon, type IResident } from '@/interfaces';
import { getIconsHandler, getResidentNameWithTitle } from '@/utils';
import { EntityImage } from '@/components/ui';
import { PageLinks } from '@/constants';
import { useOptionApi } from '@/apiHooks';

export default function ResidentSearch() {
  const SearchIcon = getIconsHandler(AppIcon.SEARCH);
  const [isOpen, setOpen] = useState(false);
  const inputRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    resident: { list: residentOptions },
  } = useOptionApi();

  const [searchedResident, setResidents] = useState(residentOptions);

  const onSearch = (text: string) => {
    if (!text) {
      setResidents(residentOptions);
      return;
    }
    const filteredResidents = residentOptions?.filter((e) => {
      return JSON.stringify(Object.values(e))
        ?.toLowerCase()
        .includes(text?.toLowerCase());
    });
    setResidents(filteredResidents);
  };

  useEffect(() => {
    setResidents(residentOptions);
  }, [residentOptions]);
  // Close popup if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
        inputRef.current?.blur();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const closeHandler = () => {
    setOpen(false);
    inputRef.current?.blur();
  };

  return (
    <div ref={containerRef} className="relative w-[300px]">
      <Input
        ref={inputRef}
        onChange={(e) => onSearch(e?.target?.value)}
        onFocus={() => setOpen(true)}
        variant="filled"
        prefix={
          <div className="pr-2">
            <SearchIcon className="text-gray-500" />
          </div>
        }
        placeholder="Search resident"
        name="resident"
      />
      {isOpen && (
        <div className="absolute top-9 left-0 z-10 flex w-full flex-col gap-2 rounded-b-sm bg-white p-2 shadow-md">
          <span className="text-text-secondary text-xs font-medium uppercase">
            Residents
          </span>
          <div className="flex flex-col">
            {searchedResident?.length > 0 ? (
              searchedResident?.map((e, key) => (
                <ResidentCard
                  key={key}
                  resident={e}
                  closeHandler={closeHandler}
                />
              ))
            ) : (
              <span className="text-text-secondary text-center text-sm">
                No data found
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const ResidentCard = ({
  resident,
  closeHandler,
}: {
  resident: IResident;
  closeHandler: () => void;
}) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        navigate(PageLinks.RESIDENT.DETAILS(resident?.id));
        closeHandler();
      }}
      className="flex cursor-pointer items-center gap-2 rounded-md p-1 hover:bg-gray-50"
    >
      <EntityImage
        size="medium"
        fullName={resident?.first_name}
        profile={resident?.photo}
      />
      <div>
        <span className="text-sm font-medium">
          {getResidentNameWithTitle(resident)}
        </span>
        <div className="text-text-secondary flex items-center gap-2 text-xs">
          <span>Floor: {resident?.floor?.name || 'N/A'}</span>
          <span>Room: {resident?.room}</span>
        </div>
      </div>
    </div>
  );
};
