import { Component, OnInit } from '@angular/core';
import { AnstalldService } from '../../anstalld-service';
import { Anstalld } from '../../models/anstalld';

@Component({
  selector: 'app-employees',
  standalone: false,
  templateUrl: './employees.html',
  styleUrl: './employees.scss',
})
export class Employees implements OnInit {

  constructor(private anstalldService: AnstalldService) { }

  anstallda: Anstalld[] = [];
  role: string = ''

  ngOnInit() {
    this.getAllEmployees();
  }

  getAllEmployees() {
    this.anstalldService.getEmployees().subscribe({
      next: (anstallda) => {
        this.anstallda = anstallda;
        console.log(anstallda);
      },
      error: (err) => {
        console.error('Kunde inte hämta anställda', err)
      }
    })
  }

  getEmployeesByRole(role: string) {
    this.anstalldService.getEmployeesByRole(role).subscribe({
      next: (anstallda) => {
        this.anstallda = anstallda;
        console.log(anstallda);
      },
      error: (err) => {
        console.log('Kunde inte hämta anställda via roll', err);
      }
    })
  }
}
