import { configureStore } from '@reduxjs/toolkit';
import appReducer from './app';
import userReducer from './user';

export const store = configureStore({
  reducer: {
    app: appReducer,
    user: userReducer,
  },
});

// Infer the `RootState`,  `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
