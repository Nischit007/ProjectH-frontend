import AppReducer, { AppActions } from './app';
import ResdientReducer, { ResidentActions } from './resident';
import UserReducer, { UserActions } from './user';
import NoteReducer, { NoteActions } from './note';
import TenantReducer, { TenantActions } from './tenant';
import HomeReducer, { HomeActions } from './home';
import OptionReducer, { OptionActions } from './options';

const Reducers = {
  AppReducer,
  ResdientReducer,
  UserReducer,
  NoteReducer,
  TenantReducer,
  HomeReducer,
  OptionReducer,
};

export {
  Reducers,
  HomeActions,
  TenantActions,
  AppActions,
  ResidentActions,
  UserActions,
  NoteActions,
  OptionActions,
};
