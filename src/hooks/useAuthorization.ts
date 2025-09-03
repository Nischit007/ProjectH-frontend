import { AppActions } from '@/store';
import { useAppDispatch, useAppSelector } from './useRedux';

export default function UseAuthorization() {
  const dispath = useAppDispatch();
  const { profile } = useAppSelector((state) => state.app);
  const tenantId = profile?.currentTenant?.tenantId as string;

  const setAppLoading = (state: boolean) => {
    dispath(AppActions.setAppLoading(state));
  };

  return { profile, setAppLoading, tenantId };
}
