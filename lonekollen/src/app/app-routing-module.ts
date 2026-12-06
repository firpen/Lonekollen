import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Employees } from './components/employees/employees';
import { Employee } from './components/employee/employee';

const routes: Routes = [
  { path: '', redirectTo: 'anstallda', pathMatch: 'full'},
  { path: 'anstallda', component: Employees },
  { path: 'anstalld/:id', component: Employee },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
