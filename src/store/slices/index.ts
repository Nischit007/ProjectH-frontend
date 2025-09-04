import AppReducer, { AppActions } from './app';
import ResdientReducer, { ResidentActions } from './resident';
import UserReducer, { UserActions } from './user';
import NoteReducer, { NoteActions } from './note';

const Reducers = {
  AppReducer,
  ResdientReducer,
  UserReducer,
  NoteReducer,
};

export { Reducers, AppActions, ResidentActions, UserActions, NoteActions };
