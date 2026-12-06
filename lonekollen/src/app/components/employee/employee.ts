import { Component } from '@angular/core';
import { Anstalld } from '../../models/anstalld';
import { AnstalldService } from '../../anstalld-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employee',
  standalone: false,
  templateUrl: './employee.html',
  styleUrl: './employee.scss',
})
export class Employee {

  constructor(private anstalldService: AnstalldService, private route: ActivatedRoute) {}

  employee: Anstalld | null = null;

  ngOnInit() {

    const id = this.route.snapshot.paramMap.get('id');

    if (id === null) {
      console.log('Inget id i URL:en');
      return
    }
    
    this.anstalldService.getEmployeeById(id).subscribe({
      next: (anstalld) => {
        this.employee = anstalld;
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
}
