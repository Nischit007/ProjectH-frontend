import { useAuthorizationApi } from '@/apiHooks';
import { MyTag } from '@/components';
import { useAuthorization } from '@/hooks';

export default function SwtichHome() {
  const { profile } = useAuthorization();
  const { switchHomeHandler, getCurrentProfile } = useAuthorizationApi();
  return (
    <MyTag
      styles={{
        minWidth: 150,
      }}
      placeholder="Select Home"
      value={profile?.current_home?.id}
      options={
        profile?.homes?.map((e) => ({
          label: e?.name,
          value: e?.id,
        })) || []
      }
      onChange={async (value) => {
        await switchHomeHandler(value, {
          onSuccess: async () => {
            await getCurrentProfile();
          },
        });
      }}
    />
  );
}
