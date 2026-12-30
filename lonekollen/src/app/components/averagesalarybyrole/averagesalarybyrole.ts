import { Component } from '@angular/core';
import { AnstalldService } from '../../anstalld-service';

@Component({
  selector: 'app-averagesalarybyrole',
  standalone: false,
  templateUrl: './averagesalarybyrole.html',
  styleUrl: './averagesalarybyrole.scss',
})
export class Averagesalarybyrole {

  constructor(private anstalldService: AnstalldService) {}

  role: string = '';
  answere: boolean = false;
  averageSalary: number = 0;

  getAverageSalaryByRole() {
    this.anstalldService.getAverageSalaryByRole(this.role).subscribe({
      next: (response) => {
        console.log(response);
        this.answere = true;
        this.averageSalary = response;
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

}
