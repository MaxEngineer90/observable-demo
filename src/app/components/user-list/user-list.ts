import { Component, inject } from '@angular/core';
import { User } from '../../models/user.model';
import { UserFacade } from '../../+state/user-facadee';
import { AsyncPipe } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { combineLatest, debounceTime, distinctUntilChanged, Observable, startWith } from 'rxjs';
import { selectAllUsers } from '../../+state/user.selectors';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-user-list',
  imports: [AsyncPipe, ReactiveFormsModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  private readonly userFacade = inject(UserFacade);

  readonly loading$ = this.userFacade.loading$;

  searchControl = new FormControl('', { nonNullable: true });
  filteredUsers$!: Observable<User[]>;

  ngOnInit(): void {
    this.userFacade.loadAllUsers();

    const search$ = this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      startWith(''),
    );

    this.filteredUsers$ = combineLatest([this.userFacade.users$, search$]).pipe(
      map(([users, searchTerm]) => {
        const term = searchTerm.toLowerCase().trim();
        if (!term) return users;

        return users.filter(
          (user) =>
            user.name.toLowerCase().includes(term) || user.email.toLowerCase().includes(term),
        );
      }),
    );
  }

  addUser = (): void => {
    const randomId = Math.floor(Math.random() * 100);
    this.userFacade.createNewUser({
      name: `Neuer User ${randomId}`,
      email: `user${randomId}@example.com`,
      role: randomId % 2 === 0 ? 'Admin' : 'User',
    });
  };

  toggleRole = (user: User): void => {
    this.userFacade.modifyUser({
      ...user,
      role: user.role === 'Admin' ? 'User' : 'Admin',
    });
  };

  removeUser = (id: number): void => {
    this.userFacade.deleteUserById(id);
  };
}
