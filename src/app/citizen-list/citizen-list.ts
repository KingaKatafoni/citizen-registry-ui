import {Component, signal, inject, OnInit} from '@angular/core';
import {CitizenService} from '../citizen';
import {Citizen, Address} from '../citizen.model';
import {RouterLink} from '@angular/router';
import {MatCard} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {
  MatCell,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatTable,
  MatTableModule
} from '@angular/material/table';
import {MatPaginator, PageEvent} from '@angular/material/paginator';


@Component({
  selector: 'app-citizen-list',
  imports: [RouterLink, MatCard, MatButton, MatTable, MatColumnDef, MatHeaderCell, MatHeaderCellDef, MatCell, MatTableModule, MatPaginator],
  templateUrl: './citizen-list.html',
  styleUrl: './citizen-list.css',
})
export class CitizenList implements OnInit {
  protected readonly pageSize = 3;
  errorMessage = signal('');

  private citizenService = inject(CitizenService);

  citizens = signal<Citizen[]>([]);
  currentPage = signal(0);
  totalPages = signal(0);
  totalElements = signal(0);
  displayedColumns = ['firstName', 'lastName', 'pesel', 'details']

  loadPage(page: number) {
    this.citizenService.getCitizens(page, this.pageSize).subscribe({
        next: (data) => {
          this.currentPage.set(data.number);
          this.totalPages.set(data.totalPages);
          this.totalElements.set(data.totalElements);
          this.citizens.set(data.content);
        },
        error: (err) => {
          if (err.status === 0) {
            this.errorMessage.set('Brak polaczenia');
          } else if (err.status === 403 || err.status === 401) {
            this.errorMessage.set('Brak dostepu. Zaloguj się ponownie.');
          } else {
            this.errorMessage.set('Coś poszlo nie tak. Sprobuj ponownie pozniej');
          }
        }
      }
    )
  }


  ngOnInit() {
    this.loadPage(0);
  }

  onPageChange(event: PageEvent) {
    this.loadPage(event.pageIndex);
  }

  nextPage() {
    if (this.currentPage() < this.totalPages() - 1) {
      this.loadPage(this.currentPage() + 1);
    }
  }

  previousPage() {
    if (this.currentPage() > 0) {
      this.loadPage(this.currentPage() - 1);
    }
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
