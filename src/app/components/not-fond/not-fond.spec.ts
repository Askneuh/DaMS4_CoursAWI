import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotFond } from './not-fond';

describe('NotFond', () => {
  let component: NotFond;
  let fixture: ComponentFixture<NotFond>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotFond]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotFond);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
