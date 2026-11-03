import {Component, inject, OnInit} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';

@Component({
  selector: 'app-citizen-detail',
  imports: [
    RouterLink
  ],
  templateUrl: './citizen-detail.html',
  styleUrl: './citizen-detail.css',
})
export class CitizenDetail implements  OnInit {
  private route = inject(ActivatedRoute);
  citizenId: number = 0;

  ngOnInit() {
    this.citizenId = Number(this.route.snapshot.paramMap.get('id'));
  }
}
