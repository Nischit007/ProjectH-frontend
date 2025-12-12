import { configureStore } from '@reduxjs/toolkit';
import { Reducers } from './slices';

export const store = configureStore({
  reducer: {
    app: Reducers.AppReducer,
    user: Reducers.UserReducer,
    resident: Reducers.ResdientReducer,
    note: Reducers.NoteReducer,
    tenant: Reducers.TenantReducer,
    home: Reducers.HomeReducer,
    option: Reducers.OptionReducer,
    form: Reducers.FormReducer,
    chart: Reducers.ChartReducer,
    task: Reducers.TaskReducer,
    incident: Reducers.IncidentReducer,
    document: Reducers.DocumentReducer,
    audit: Reducers.AuditReducer,
    aiChat: Reducers.AIChatReducer,
  },
});

// Infer the `RootState`,  `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
export * from './slices';
