import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmployesListComponent } from './gestionEmployes/employes-list/employes-list.component';

const routes: Routes = [
  {path:'ListeEmployes', component:EmployesListComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
