import { createAction, createActionGroup, emptyProps, props } from '@ngrx/store';
import { User } from '../models/user.model';

// LOAD CRUD
export const loadUsers = createAction('[User/API] Load Users');
export const loadUsersSuccess = createAction('[User/API] Load Users Success', props<{ users: User[] }>());
export const loadUsersFailure = createAction('[User/API] Load Users Failure', props<{ error: string }>());

// CREATE CRUD
export const createUser = createAction('[User/API] Create User', props<{ user: Omit<User, 'id'> }>());
export const createUserSuccess = createAction('[User/API] Create User Success', props<{ user: User }>());

// UPDATE CRUD
export const updateUser = createAction('[User/API] Update User', props<{ user: User }>());
export const updateUserSuccess = createAction('[User/API] Update User Success', props<{ user: User }>());

// DELETE CRUD
export const deleteUser = createAction('[User/API] Delete User', props<{ id: number }>());
export const deleteUserSuccess = createAction(
  '[User/API] Delete User Success',
  props<{ id: number }>(),
);

export const deleteUserMergeMap = createAction(
  '[User/Schulung] Delete User via MergeMap',
  props<{ id: number }>(),
);

export const createUserExhaustMap = createAction(
  '[User/Schulung] Create User via ExhaustMap',
  props<{ user: Omit<User, 'id'> }>(),
);
