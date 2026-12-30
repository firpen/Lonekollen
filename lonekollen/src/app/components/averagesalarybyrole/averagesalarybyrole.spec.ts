import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Averagesalarybyrole } from './averagesalarybyrole';

describe('Averagesalarybyrole', () => {
  let component: Averagesalarybyrole;
  let fixture: ComponentFixture<Averagesalarybyrole>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Averagesalarybyrole],
    }).compileComponents();

    fixture = TestBed.createComponent(Averagesalarybyrole);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
