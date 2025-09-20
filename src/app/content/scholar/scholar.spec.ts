import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Scholar } from './scholar';

describe('Scholar', () => {
  let component: Scholar;
  let fixture: ComponentFixture<Scholar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Scholar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Scholar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
