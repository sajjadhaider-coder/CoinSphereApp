import { TestBed } from '@angular/core/testing';

import { StableCoinService } from './stable-coin-service';

describe('StableCoinService', () => {
  let service: StableCoinService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StableCoinService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
