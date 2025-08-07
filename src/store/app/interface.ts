export enum AuthState {
  AUTHROIZED = 'AUTHROIZED',
  UNAUTHROIZED = 'UNAUTHROIZED',
  LOADING = 'LOADING',
}

export interface AppState {
  authenticationState: AuthState;
}
