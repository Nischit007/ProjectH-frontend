import React, { createContext, useState } from 'react';
import type { FilterInterface } from '@/interfaces';

export const FilterContext = createContext<{
  filter: Partial<FilterInterface>;
  setFilter: (payload: Partial<FilterInterface>) => void;
}>({
  filter: {
    charts: [],
    floors: [],
    is_archive: false,
    modules: [],
    residents: [],
    room_no: '',
    date: [],
  },
  setFilter: () => {},
});

export const FilterContextProvider = ({
  children,
}: {
  children: React.ReactElement;
}) => {
  const [filter, setFilter] = useState<Partial<FilterInterface>>({
    charts: [],
    floors: [],
    is_archive: false,
    modules: [],
    residents: [],
    room_no: '',
    date: [],
  });

  return (
    <FilterContext.Provider
      value={{
        filter: filter,
        setFilter: (payload) => setFilter(payload),
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};
