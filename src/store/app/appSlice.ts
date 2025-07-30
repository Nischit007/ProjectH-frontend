import { createSlice } from '@reduxjs/toolkit';

export interface AppState {
  authenticationState: 'authenticated' | 'unauthorized';
}

const initialState = {
  authenticationState: 'authenticated',
} as AppState;

export const appSlice = createSlice({
  name: 'app',
  initialState: initialState,
  reducers: {
    updateAuthenticationState: (state) => {
      state.authenticationState = 'unauthorized';
      return state;
    },
  },
});

export const { updateAuthenticationState } = appSlice.actions;

export default appSlice.reducer;
