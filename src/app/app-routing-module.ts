import { CreateCategory } from './models/category';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Dashboard } from './admin-components/dashboard/dashboard';
import { CategoryList } from './admin-components/category/category-list/category-list';
import { CategoryCreate } from './admin-components/category/category-create/category-create';
import { CategoryUpdate } from './admin-components/category/category-update/category-update';

const routes: Routes = [

{
    path: 'admin',
    component:AdminLayout,
    children:[

      {path:'',component:Dashboard},
      {path:'category',component:CategoryList},
      {path:'category/create',component:CategoryCreate},
      {path:'category/update/:id',component:CategoryUpdate},
    ]

},



];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
