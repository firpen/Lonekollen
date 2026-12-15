import { Component } from '@angular/core';
import { Anstalld } from '../../models/anstalld';
import { AnstalldService } from '../../anstalld-service';
import { ActivatedRoute } from '@angular/router';
import { BreadcrumbService } from '../../breadcrumb-service';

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
    private breadcrumbService: BreadcrumbService,
  ) {}

  employee: Anstalld | null = null;

  approve: boolean = false;

  private timer?: ReturnType<typeof setTimeout>;

  onApprove() {
    this.approve = true;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => { this.approve = false; }, 3000)
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id === null) {
      console.log('Inget id i URL:en');
      return;
    }

    this.anstalldService.getEmployeeById(id).subscribe({
      next: (anstalld) => {
        this.employee = anstalld;
        this.breadcrumbService.valtNamn.next(anstalld.namn);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
