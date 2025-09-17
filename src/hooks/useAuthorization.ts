import { AppActions } from '@/store';
import { useAppDispatch, useAppSelector } from './useRedux';
import { UserType } from '@/interfaces';

export default function UseAuthorization() {
  const dispath = useAppDispatch();
  const { profile } = useAppSelector((state) => state.app);
  const tenantId = profile?.current_home?.id as string;

  const isSuperAdmin = profile?.type === UserType.SUPER_ADMIN;
  const setAppLoading = (state: boolean) => {
    dispath(AppActions.setAppLoading(state));
  };

  const haveAccess = (type: UserType | UserType[]) => {
    if (Array.isArray(type)) {
      return type?.some((e) => e == profile?.type);
    } else {
      return profile?.type == type;
    }
  };

  return { profile, setAppLoading, tenantId, haveAccess, isSuperAdmin };
}
