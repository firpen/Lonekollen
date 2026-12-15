import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { Anstalld } from '../../models/anstalld';

@Component({
  selector: 'app-payslip',
  standalone: false,
  templateUrl: './payslip.html',
  styleUrl: './payslip.scss',
})
export class Payslip implements OnChanges {

  @Input() anstalld: Anstalld | null = null;
  @Output() approve = new EventEmitter<void>();

  godkann() {
    this.approve.emit();
  }

  ngOnChanges() {
    if (this.anstalld === null) {
      return
    }
    this.skatt = this.anstalld.lon * 0.33;
    this.nettolon = this.anstalld.lon - this.skatt;
  }

  skatt: number = 0;
  nettolon: number = 0;
}
