import AppReducer, { AppActions } from './app';
import ResdientReducer, { ResidentActions } from './resident';
import UserReducer, { UserActions } from './user';

const Reducers = {
  AppReducer,
  ResdientReducer,
  UserReducer,
};

export { Reducers, AppActions, ResidentActions, UserActions };
