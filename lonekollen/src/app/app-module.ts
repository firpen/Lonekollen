import {
  NgModule,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Employees } from './components/employees/employees';
import { FormsModule } from '@angular/forms';
import { Employee } from './components/employee/employee';
import { Payslip } from './components/payslip/payslip';

@NgModule({
  declarations: [App, Employees, Employee, Payslip],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideZoneChangeDetection(),
  ],
  bootstrap: [App],
})
export class AppModule {}
