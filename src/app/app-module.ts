import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Dashboard } from './admin-components/dashboard/dashboard';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CategoryList } from './admin-components/category/category-list/category-list';
import { CategoryCreate } from './admin-components/category/category-create/category-create';
import { CategoryUpdate } from './admin-components/category/category-update/category-update';
import { HistoryList } from './admin-components/history/history-list/history-list';
import { HistoryCreate } from './admin-components/history/history-create/history-create';
import { HistoryUpdate } from './admin-components/history/history-update/history-update';
import { ProductList } from './admin-components/product/product-list/product-list';
import { ProductCreate } from './admin-components/product/product-create/product-create';
import { ProductUpdate } from './admin-components/product/product-update/product-update';

@NgModule({
  declarations: [
    App,
    AdminLayout,
    Dashboard,
    CategoryList,
    CategoryCreate,
    CategoryUpdate,
    HistoryList,
    HistoryCreate,
    HistoryUpdate,
    ProductList,
    ProductCreate,
    ProductUpdate,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
  /*
          !!  BURDA BOOSTRAP BAŞLANGIC UYGULAMSI HANGI COMPONENT AYAĞA KALAKACAK
          !!  DEFAULT APP OLDUĞU İÇİN BAŞLANGICTA APP.HTML AYAĞA KALKAR
          TODO => HOME  YAZSAYDIK HOME.HTML AYAĞA KALKARDI  !!!!!!!!!!!!!!!!!!!!!!!!!
          ?? UNUTMA
          ** TEKRAR ET

  */
})
export class AppModule {}
