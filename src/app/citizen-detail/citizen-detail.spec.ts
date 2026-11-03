import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitizenDetail } from './citizen-detail';

describe('CitizenDetail', () => {
  let component: CitizenDetail;
  let fixture: ComponentFixture<CitizenDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CitizenDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(CitizenDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
