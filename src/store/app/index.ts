import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { AppAuthState, type LoginProfile } from '@/interfaces';

import { type AppState } from './interface';

const initialState = {
  authenticationState: AppAuthState.LOADING,
} as AppState;

export const appSlice = createSlice({
  name: 'app',
  initialState: initialState,
  reducers: {
    updateAuthenticationState: (state, action: PayloadAction<AppAuthState>) => {
      state.authenticationState = action.payload;
      return state;
    },
    setProfile: (state, action: PayloadAction<LoginProfile>) => {
      state.profile = action.payload;
      return state;
    },
    logout: (state) => {
      state.authenticationState = AppAuthState.UNAUTHROIZED;
      state.profile = undefined;
      return state;
    },
    setAppLoading: (state, action: PayloadAction<boolean>) => {
      state.isAppLoading = action.payload;
      return state;
    },
  },
});

export const AppStoreActons = appSlice.actions;

export default appSlice.reducer;
