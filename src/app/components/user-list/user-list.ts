import { Component, computed, inject } from '@angular/core';
import { User } from '../../models/user.model';
import { UserFacade } from '../../+state/user-facadee';
import { AsyncPipe } from '@angular/common';
import { Observable, take } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-user-list',
  imports: [AsyncPipe],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  private readonly userFacade = inject(UserFacade);

  readonly users$ = this.userFacade.users$;
  readonly loading$ = this.userFacade.loading$;


  ngOnInit(): void {
    this.userFacade.loadAllUsers();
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

  triggerMergeMapStressTest(): void {
    this.users$.pipe(take(1)).subscribe((users) => {
      const usersToWithMergeMap = users.slice(0, 3);
      usersToWithMergeMap.forEach((user) => {
        this.userFacade.deleteUserViaMergeMap(user.id);
      });
    });
  }

  triggerExhaustMapTest(): void {
    let userLenth = 0;
    this.users$.pipe(map((users) => users.length)).subscribe(l => userLenth=l);

    const dummyUser = {
      name: `Exhaust User ${userLenth+1}`,
      email: 'exhaust@test.com',
      role: 'User',
    };

    this.userFacade.createUserViaExhaustMap(dummyUser);
  }
}
