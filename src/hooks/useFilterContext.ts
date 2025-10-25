import { useContext } from 'react';
import { FilterContext } from '@/context';

export default function useFilterContext() {
  const { filter, setFilter } = useContext(FilterContext);
  return {
    filter,
    setFilter,
  };
}
