import { inject, Injectable } from '@angular/core';
import * as UserActions from './user.actions';
import * as UserSelectors from './user.selectors';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserFacade {
  private readonly store = inject(Store);

  // 1. STREAMS (Exponiert den State als saubere RxJS Observables für Komponenten)
  readonly users$: Observable<User[]> = this.store.select(UserSelectors.selectAllUsers);
  readonly loading$: Observable<boolean> = this.store.select(UserSelectors.selectUserLoading);

  // 2. METHODS (Kapselt das ngrx-dispatching mittels Arrow-Functions)

  // GET / LOAD Trigger
  readonly loadAllUsers = (): void => {
    this.store.dispatch(UserActions.loadUsers());
  };

  // CREATE Trigger
  readonly createNewUser = (user: Omit<User, 'id'>): void => {
    this.store.dispatch(UserActions.createUser({ user }));
  };

  // UPDATE Trigger
  readonly modifyUser = (user: User): void => {
    this.store.dispatch(UserActions.updateUser({ user }));
  };

  // DELETE Trigger
  readonly deleteUserById = (id: number): void => {
    this.store.dispatch(UserActions.deleteUser({ id }));
  };

  // MERGE MAP
  readonly deleteUserViaMergeMap = (id: number): void => {
    this.store.dispatch(UserActions.deleteUserMergeMap({ id }));
  };

  // EXHAUST MAP
  readonly createUserViaExhaustMap = (user: Omit<User, 'id'>): void => {
    this.store.dispatch(UserActions.createUserExhaustMap({ user }));
  };
}
