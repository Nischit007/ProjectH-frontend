import { AppStoreActons } from '@/store/app';
import { useAppDispatch } from './useRedux';

export default function useAppHandlers() {
  const dispath = useAppDispatch();
  const setAppLoading = (state: boolean) => {
    dispath(AppStoreActons.setAppLoading(state));
  };
  return { setAppLoading };
}
