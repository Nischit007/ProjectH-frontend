import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { AuthState, type AppState } from './interface';

const initialState = {
  authenticationState: AuthState.AUTHROIZED,
} as AppState;

export const appSlice = createSlice({
  name: 'app',
  initialState: initialState,
  reducers: {
    updateAuthenticationState: (state, action: PayloadAction<AuthState>) => {
      state.authenticationState = action.payload;
      return state;
    },
  },
});

export const { updateAuthenticationState } = appSlice.actions;

export default appSlice.reducer;
