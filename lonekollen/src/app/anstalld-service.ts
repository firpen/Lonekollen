import { Injectable } from '@angular/core';
import { Anstalld } from './models/anstalld';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AnstalldService {
  constructor(private http: HttpClient) {}

  private apiUrl = 'http://localhost:5137/api/employee';

  getEmployees(): Observable<Anstalld[]> {
    return this.http.get<Anstalld[]>(this.apiUrl);
  }

  getEmployeesByRole(role: string): Observable<Anstalld[]> {
    return this.http.get<Anstalld[]>(`${this.apiUrl}/role/${role}`);
  }

  getEmployeeById(id: string): Observable<Anstalld> {
    return this.http.get<Anstalld>(`${this.apiUrl}/${id}`);
  }

  getAverageSalaryByRole(role: string): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/averagesalarybyrole?role=${role}`);
  }
}
