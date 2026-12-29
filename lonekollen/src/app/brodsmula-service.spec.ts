import { TestBed } from '@angular/core/testing';

import { BrodsmulaService } from './brodsmula-service';

describe('BrodsmulaService', () => {
  let service: BrodsmulaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BrodsmulaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
