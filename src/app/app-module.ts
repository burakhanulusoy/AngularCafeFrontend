import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Dashboard } from './admin-components/dashboard/dashboard';
import {provideHttpClient} from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CategoryList } from './admin-components/category/category-list/category-list';
import { CategoryCreate } from './admin-components/category/category-create/category-create';
import { CategoryUpdate } from './admin-components/category/category-update/category-update';

@NgModule({
  declarations: [App, AdminLayout,
    Dashboard,
    CategoryList,
    CategoryCreate,
    CategoryUpdate],
  imports: [BrowserModule, AppRoutingModule,FormsModule],
  providers: [provideBrowserGlobalErrorListeners(),provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
