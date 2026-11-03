import { Injectable, inject } from '@angular/core';
import { HttpClient} from '@angular/common/http';
import {map, Observable} from 'rxjs';
import { Citizen } from './citizen.model';

@Injectable({
  providedIn: 'root',
})
export class CitizenService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/citizens';

  getCitizens(): Observable<Citizen[]>{
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => response.content)
    );
  }


  addCitizen(citizen: Citizen): Observable<Citizen>{
    return this.http.post<Citizen>(this.apiUrl, citizen);
  }
}
