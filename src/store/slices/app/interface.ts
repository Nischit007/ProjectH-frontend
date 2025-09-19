import type { AppAuthState, LoginProfile } from '@/interfaces';

export interface AppState {
  authenticationState: AppAuthState;
  isAppLoading: boolean;
  profile?: LoginProfile;
}
