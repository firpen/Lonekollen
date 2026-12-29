import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Employees } from './components/employees/employees';
import { Lonekostnad } from './components/lonekostnad/lonekostnad';
import { Employee } from './components/employee/employee';

const routes: Routes = [
  { path: '', redirectTo: 'anstallda', pathMatch: 'full' },
  { path: 'lonekostnad', data: { brodsmula: 'Lönekostnad' }, component: Lonekostnad },
  {
    path: 'anstallda',
    data: { brodsmula: 'Anställda' },
    children: [
      { path: ':id', component: Employee, data: { brodsmula: 'Anställd' } },
      { path: '', component: Employees },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
