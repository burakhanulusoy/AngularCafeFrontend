import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Dashboard } from './admin-components/dashboard/dashboard';
import { Category } from './admin-components/category/category';

const routes: Routes = [

{
    path: 'admin',
    component:AdminLayout,
    children:[

      {path:'',component:Dashboard},
      {path:'category',component:Category}
    ]

}



];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
