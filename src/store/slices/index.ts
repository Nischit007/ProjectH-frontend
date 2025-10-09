import AppReducer, { AppActions } from './app';
import ResdientReducer, { ResidentActions } from './resident';
import UserReducer, { UserActions } from './user';
import NoteReducer, { NoteActions } from './note';
import TenantReducer, { TenantActions } from './tenant';
import HomeReducer, { HomeActions } from './home';
import OptionReducer, { OptionActions } from './options';
import FormReducer, { FormActions } from './form';
import ChartReducer, { ChartActions } from './chart';
import TaskReducer, { TaskActions } from './task';
import IncidentReducer, { IncidentActions } from './incident';

const Reducers = {
  AppReducer,
  ResdientReducer,
  UserReducer,
  NoteReducer,
  TenantReducer,
  HomeReducer,
  OptionReducer,
  FormReducer,
  ChartReducer,
  TaskReducer,
  IncidentReducer,
};

export {
  Reducers,
  ChartActions,
  HomeActions,
  FormActions,
  TenantActions,
  AppActions,
  ResidentActions,
  UserActions,
  NoteActions,
  OptionActions,
  TaskActions,
  IncidentActions,
};
