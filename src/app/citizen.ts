import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Citizen, Page} from './citizen.model';

@Injectable({
  providedIn: 'root',
})
export class CitizenService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/citizens';

  getCitizens(page: number, size: number): Observable<Page<Citizen>> {
    const params = new HttpParams().set('page', page).set('size', size)
    return this.http.get<Page<Citizen>>(this.apiUrl, {
        params: params
      }
    );

  }

  getCitizen(id: number): Observable<Citizen> {
    return this.http.get<Citizen>(`${this.apiUrl}/${id}`);
  }


  addCitizen(citizen: Citizen): Observable<Citizen> {
    return this.http.post<Citizen>(this.apiUrl, citizen);
  }
}
