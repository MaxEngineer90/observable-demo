import { Injectable } from '@angular/core';
import { BehaviorSubject, delay, Observable, of, tap } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private initialUsers: Array<User> = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    role: i % 2 === 0 ? 'Admin' : 'User',
  }));

  private usersSubject$ = new BehaviorSubject<Array<User>>([]);

  getUsers = (): Observable<Array<User>> => {
    this.usersSubject$.next(this.initialUsers);
    return this.usersSubject$.asObservable();
  };

  createUser = (newUser: Omit<User, 'id'>): Observable<User> => {
    const currentUsers = this.usersSubject$.value;
    const nextId = currentUsers.length > 0 ? Math.max(...currentUsers.map((u) => u.id)) + 1 : 1;
    const userWithId: User = { ...newUser, id: nextId };

    this.usersSubject$.next([...currentUsers, userWithId]);
    return of(userWithId).pipe(
      delay(2000),
      tap(() => console.log('Create User')),
    );
  };

  updateUser = (updatedUser: User): Observable<User> => {
    const currentUsers = this.usersSubject$.value;
    const updatedList = currentUsers.map((user) =>
      user.id === updatedUser.id ? { ...user, ...updatedUser } : user,
    );

    this.usersSubject$.next(updatedList);
    return of(updatedUser);
  };

  deleteUser = (id: number): Observable<boolean> => {
    return of(true).pipe(
      delay(200),
      tap(() => {

        console.log('Delete User');

        const currentUsers = this.usersSubject$.value;
        const filteredList = [...currentUsers].filter((user) => user.id !== id);
        this.usersSubject$.next(filteredList);
      }),
    );
  };
}
