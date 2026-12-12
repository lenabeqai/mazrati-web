import { TestBed } from '@angular/core/testing';

import { FarmUsersService } from './farm-users.service';

describe('FarmUsersService', () => {
  let service: FarmUsersService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FarmUsersService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
