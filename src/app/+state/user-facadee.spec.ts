import { TestBed } from '@angular/core/testing';

import { UserFacadee } from './user-facadee';

describe('UserFacadee', () => {
  let service: UserFacadee;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserFacadee);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
