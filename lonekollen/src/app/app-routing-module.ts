import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Employees } from './components/employees/employees';
import { Employee } from './components/employee/employee';

const routes: Routes = [
  { path: '', redirectTo: 'anstallda', pathMatch: 'full' },
  {
    path: 'anstallda',
    data: { breadcrumb: 'Anställda' },
    children: [
      { path: '', component: Employees },
      { path: ':id', component: Employee, data: { breadcrumb: 'Anställd' } },
    ],
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
