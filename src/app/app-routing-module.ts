import { CreateCategory } from './models/category';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Dashboard } from './admin-components/dashboard/dashboard';
import { CategoryList } from './admin-components/category/category-list/category-list';
import { CategoryCreate } from './admin-components/category/category-create/category-create';
import { CategoryUpdate } from './admin-components/category/category-update/category-update';
import { HistoryList } from './admin-components/history/history-list/history-list';
import { HistoryCreate } from './admin-components/history/history-create/history-create';
import { HistoryUpdate } from './admin-components/history/history-update/history-update';
import { ProductList } from './admin-components/product/product-list/product-list';
import { ProductCreate } from './admin-components/product/product-create/product-create';
import { ProductUpdate } from './admin-components/product/product-update/product-update';
import { ExampleList } from './admin-components/example/example-list/example-list';
import { ExampleCreate } from './admin-components/example/example-create/example-create';
import { ExampleUpdate } from './admin-components/example/example-update/example-update';
import { BannerList } from './admin-components/banner/banner-list/banner-list';
import { BannerCreate } from './admin-components/banner/banner-create/banner-create';
import { BannerUpdate } from './admin-components/banner/banner-update/banner-update';
import { ContactList } from './admin-components/contact/contact-list/contact-list';
import { ContactCreate } from './admin-components/contact/contact-create/contact-create';
import { ContactUpdate } from './admin-components/contact/contact-update/contact-update';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Home } from './ui-components/home/home';
import { MessageList } from './admin-components/message/message-list/message-list';
import { MessageUpdate } from './admin-components/message/message-update/message-update';

const routes: Routes = [

{

path:'',
component:MainLayout,
children:[
  {path:'',component:Home},
]

},



{
    path: 'admin',
    component:AdminLayout,
    children:[

      {path:'',component:Dashboard},
      {path:'category',component:CategoryList},
      {path:'category/create',component:CategoryCreate},
      {path:'category/update/:id',component:CategoryUpdate},
      /*
          History için url ler
      */
       {path:'history',component:HistoryList},
       {path:'history/create',component:HistoryCreate},
       {path:'history/update/:id',component:HistoryUpdate},

       /*

       !!Product için url ler
       */

       {path:'product',component:ProductList},
       {path:'product/create',component:ProductCreate},
       {path:'product/update/:id',component:ProductUpdate},

       /*

      !! example için url ler
       */
       {path:'example',component:ExampleList},
       {path:'example/create',component:ExampleCreate},
       {path:'example/update/:id',component:ExampleUpdate},


       /*
         !!banner için
       */

       {path:'banner',component:BannerList},
       {path:'banner/create',component:BannerCreate},
       {path:'banner/update/:id',component:BannerUpdate},
       /*
       ?? CONTACT İÇİN
       */
       {path:'contact',component:ContactList},
       {path:'contact/create',component:ContactCreate},
       {path:'contact/update/:id',component:ContactUpdate},

       { path: 'messages', component: MessageList },
{ path: 'messages/update/:id', component: MessageUpdate },
    ],


},


{
path:'**',redirectTo:''
},




];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    anchorScrolling: 'enabled',
    scrollPositionRestoration: 'enabled'
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
