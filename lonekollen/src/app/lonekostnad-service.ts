import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { lonekostnad } from './models/lonekostnadperroll';

@Injectable({
  providedIn: 'root',
})
export class LonekostnadService {
  constructor(private http: HttpClient) {}

  private apiUrl = 'http://localhost:5137/api/employee';

  getLonekostandPerRoll(): Observable<lonekostnad[]> {
    return this.http.get<lonekostnad[]>(`${this.apiUrl}/salarycostbyrole`);
  }
}
