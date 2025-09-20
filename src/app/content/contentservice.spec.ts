import { TestBed } from '@angular/core/testing';

import { Contentservice } from './contentservice';

describe('Contentservice', () => {
  let service: Contentservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Contentservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
