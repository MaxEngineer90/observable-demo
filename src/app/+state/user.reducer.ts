import { createFeature, createReducer, on } from '@ngrx/store';

import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { User } from '../models/user.model';
import * as UserActions from './user.actions';
export const userFeatureKey = 'user';

export interface State extends EntityState<User> {
  loading: boolean;
  error: string | null;
}

export const adapter: EntityAdapter<User> = createEntityAdapter<User>();

export const initialState: State = adapter.getInitialState({
  loading: false,
  error: null,
});

export const userReducer = createReducer(
  initialState,

  on(UserActions.loadUsers, (state) => ({ ...state, loading: true })),
  on(
    UserActions.loadUsersSuccess,
    (state, { users }) => adapter.setAll(users, { ...state, loading: false }), // Befüllt das Array mit 10 Usern
  ),

  on(
    UserActions.createUserSuccess,
    (state, { user }) => adapter.addOne(user, { ...state, loading: false }), // Pusht neuen User ins Array
  ),

  on(
    UserActions.updateUserSuccess,
    (state, { user }) =>
      adapter.updateOne({ id: user.id, changes: user }, { ...state, loading: false }), // Update im Array
  ),

  on(
    UserActions.deleteUserSuccess,
    (state, { id }) => adapter.removeOne(id, { ...state, loading: false }), // Löscht aus dem Array
  ),
);
