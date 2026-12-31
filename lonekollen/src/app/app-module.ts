import {
  LOCALE_ID,
  NgModule,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { registerLocaleData } from '@angular/common';
import localeSv from '@angular/common/locales/sv';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Employees } from './components/employees/employees';
import { FormsModule } from '@angular/forms';
import { Employee } from './components/employee/employee';
import { Payslip } from './components/payslip/payslip';
import { Lonekostnad } from './components/lonekostnad/lonekostnad';
import { Averagesalarybyrole } from './components/averagesalarybyrole/averagesalarybyrole';
import { Breadcrumb } from './components/breadcrumb/breadcrumb';

registerLocaleData(localeSv);

@NgModule({
  declarations: [App, Employees, Employee, Payslip, Lonekostnad, Averagesalarybyrole, Breadcrumb],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideZoneChangeDetection(),
    { provide: LOCALE_ID, useValue: 'sv-SE' },
  ],
  bootstrap: [App],
})
export class AppModule {}
