import {Component, signal, inject, OnInit} from '@angular/core';
import {CitizenService} from '../citizen';
import {Citizen, Address} from '../citizen.model';
import {RouterLink} from '@angular/router';


@Component({
  selector: 'app-citizen-list',
  imports: [RouterLink],
  templateUrl: './citizen-list.html',
  styleUrl: './citizen-list.css',
})
export class CitizenList implements OnInit {

  private citizenService = inject(CitizenService);

  citizens = signal<Citizen[]>([]);

  ngOnInit() {
    this.citizenService.getCitizens().subscribe(
      data => {
        this.citizens.set(data);
      }
    );
  }

  addCitizen() {
    const address: Address = {
      street: 'ulica',
      buildingNumber: '2',
      city: 'Poznan',
      zipCode: '23-098',
      voivodeship: 'wlkp'
    }
    const newCitizen: Citizen = {
      firstName: 'Nowy',
      lastName: 'Obywatel',
      pesel: '000000000000',
      dateOfBirth: '1990-12-14',
      gender: 'MALE',
      email: 'nowy.obywatel@eurzad.gov.pl',
      address: address

    }
    this.citizenService.addCitizen(newCitizen).subscribe(
      saved => {
        this.citizens.update(list => [...list, saved]);
      }
    )
  }

}
