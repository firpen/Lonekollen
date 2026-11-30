import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Employees } from './components/employees/employees';

const routes: Routes = [
  { path: '', redirectTo: 'anstallda', pathMatch: 'full'},
  { path: 'anstallda', component: Employees },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
