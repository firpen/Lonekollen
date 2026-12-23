import { TestBed } from '@angular/core/testing';

import { LonekostnadService } from './lonekostnad-service';

describe('LonekostnadService', () => {
  let service: LonekostnadService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LonekostnadService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
