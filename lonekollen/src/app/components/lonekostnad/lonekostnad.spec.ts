import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lonekostnad } from './lonekostnad';

describe('Lonekostnad', () => {
  let component: Lonekostnad;
  let fixture: ComponentFixture<Lonekostnad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Lonekostnad],
    }).compileComponents();

    fixture = TestBed.createComponent(Lonekostnad);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
