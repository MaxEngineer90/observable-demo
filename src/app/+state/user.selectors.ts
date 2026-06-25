import { createFeatureSelector, createSelector } from '@ngrx/store';
import { State, adapter } from './user.reducer';

export const selectUserState = createFeatureSelector<State>('user');

const { selectAll } = adapter.getSelectors();

export const selectAllUsers = createSelector(selectUserState, selectAll);

export const selectUserLoading = createSelector(selectUserState, (state: State) => state.loading);
