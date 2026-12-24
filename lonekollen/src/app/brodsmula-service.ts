import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BrodsmulaService {

  valtNamn = new BehaviorSubject<string>('');

}
