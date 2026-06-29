import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, concatMap, switchMap, mergeMap, exhaustMap } from 'rxjs/operators';
import { Observable, EMPTY, of } from 'rxjs';
import * as UserActions from './user.actions';
import { UserService } from '../services/user';

@Injectable()
export class UserEffects {
  private actions$ = inject(Actions);
  private userService = inject(UserService);

  // LOAD EFFECT
  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loadUsers),
      switchMap(() =>
        this.userService.getUsers().pipe(
          map((users) => UserActions.loadUsersSuccess({ users })),
          catchError((error) => of(UserActions.loadUsersFailure({ error: error.message }))),
        ),
      ),
    ),
  );

  // CREATE EFFECT
  createUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.createUser),
      mergeMap(({ user }) =>
        this.userService
          .createUser(user)
          .pipe(map((newByUser) => UserActions.createUserSuccess({ user: newByUser }))),
      ),
    ),
  );

  // UPDATE EFFECT
  updateUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.updateUser),
      mergeMap(({ user }) =>
        this.userService
          .updateUser(user)
          .pipe(map((updatedUser) => UserActions.updateUserSuccess({ user: updatedUser }))),
      ),
    ),
  );

  // DELETE EFFECT
  deleteUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.deleteUser),
      concatMap(({ id }) =>
        this.userService.deleteUser(id).pipe(map(() => UserActions.deleteUserSuccess({ id }))),
      ),
    ),
  );

  deleteWithMergeMap$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.deleteUserMergeMap),
      mergeMap(({ id }) =>
        this.userService.deleteUser(id).pipe(
          map(() => UserActions.deleteUserSuccess({ id })),
        ),
      ),
    ),
  );

  createUserWithExhaustMap$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.createUserExhaustMap),
      exhaustMap(({ user }) =>
        this.userService.createUser(user).pipe(
          map((newUser) => UserActions.createUserSuccess({ user: newUser })),
        ),
      ),
    ),
  );
}
