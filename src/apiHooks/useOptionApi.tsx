import { toast } from 'react-toastify';

import { ApiEndPoints } from '@/constants';
import { ApiClient } from '@/services';
import { OptionActions } from '@/store';
import { handleUnknownError } from '@/utils';
import { useAppDispatch, useAppSelector, useAuthorization } from '@/hooks';

export default function useOptionApi() {
  const { getApi } = ApiClient();
  const dispatch = useAppDispatch();
  const { currentHome } = useAuthorization();
  const { home, resident, user, floor } = useAppSelector(
    (state) => state.option
  );

  const getHomeOptions = async () => {
    try {
      const res = await getApi(ApiEndPoints.home.get_list);
      dispatch(OptionActions.setHome(res?.data));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
    }
  };
  const getResidentOptions = async () => {
    try {
      const res = await getApi(ApiEndPoints.resident.get_list);
      dispatch(OptionActions.setResident(res?.data));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
    }
  };
  const getUserOptions = async () => {
    try {
      const res = await getApi(ApiEndPoints.user.get_list);
      dispatch(OptionActions.setUser(res?.data));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
    }
  };
  const getFloorOptions = async () => {
    try {
      const res = await getApi(ApiEndPoints.floor.get_list, {
        home_id: currentHome?.id,
      });
      dispatch(OptionActions.setFloor(res?.data));
    } catch (err) {
      const handledError = handleUnknownError(err);
      toast.error(handledError?.message);
    }
  };

  return {
    home,
    resident,
    user,
    floor,
    getFloorOptions,
    getHomeOptions,
    getResidentOptions,
    getUserOptions,
  };
}
