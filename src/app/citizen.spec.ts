import { TestBed } from '@angular/core/testing';
import {Citizen} from './citizen.model';
import {CitizenService} from './citizen';


describe('CitizenService', () => {
  let service: CitizenService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CitizenService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
