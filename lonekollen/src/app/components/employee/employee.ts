import { Component } from '@angular/core';
import { Anstalld } from '../../models/anstalld';
import { AnstalldService } from '../../anstalld-service';
import { ActivatedRoute } from '@angular/router';
import { BrodsmulaService } from '../../brodsmula-service';
import { lastValueFrom } from 'rxjs';

@Component({
  selector: 'app-employee',
  standalone: false,
  templateUrl: './employee.html',
  styleUrl: './employee.scss',
})
export class Employee {
  constructor(
    private anstalldService: AnstalldService,
    private route: ActivatedRoute,
    private brodsmulaService: BrodsmulaService,
  ) {}

  employee: Anstalld | null = null;

  approve: boolean = false;

  private timer?: ReturnType<typeof setTimeout>;

  onApprove() {
    this.approve = true;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.approve = false;
    }, 3000);
  }

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id === null) {
      console.log('Inget id i URL:en');
      return;
    }

    try {
      const anstalld = await lastValueFrom(this.anstalldService.getEmployeeById(id));
      if (anstalld) {
        this.employee = anstalld;
        this.brodsmulaService.valtNamn.next(anstalld.namn);
      }
    } catch (err) {
      console.log(err);
    }

    /* this.anstalldService.getEmployeeById(id).subscribe({
      next: (anstalld) => {
        this.employee = anstalld;
        this.brodsmulaService.valtNamn.next(anstalld.namn);
      },
      error: (err) => {
        console.log(err);
      },
    });
    */
  }
}
