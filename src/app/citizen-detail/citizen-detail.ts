import {Component, inject, OnInit, signal} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {CitizenService} from '../citizen';
import {MatCard, MatCardTitle} from '@angular/material/card';
import {Citizen} from '../citizen.model';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-citizen-detail',
  imports: [
    RouterLink,
    MatCard,
    MatCardTitle,
    MatButton
  ],
  templateUrl: './citizen-detail.html',
  styleUrl: './citizen-detail.css',
})
export class CitizenDetail implements  OnInit {
  private route = inject(ActivatedRoute);
  private citizenService = inject(CitizenService);
  citizenId: number = 0;
  citizen = signal<Citizen | null>(null);
  errorMessage = signal('');

  ngOnInit() {
    this.citizenId = Number(this.route.snapshot.paramMap.get('id'));
    this.citizenService.getCitizen(this.citizenId).subscribe({
      next: (data) => {
        this.citizen.set(data);
      },
      error: (err) => {
        if(err.status === 0) {
          this.errorMessage.set('Brak połącznia')
        } else if(err.status === 404 ) {
          this.errorMessage.set('Obywatel o podanym id nie istnieje')
        } else {
          this.errorMessage.set('Coś poszło nie tak. Spróbuj później.')
        }

      }
    });
  }
}
