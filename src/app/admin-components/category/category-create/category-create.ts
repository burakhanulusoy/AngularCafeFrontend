import { CreateCategory } from './../../../models/category';
import { Component, inject, signal } from '@angular/core';
import { CategoryService } from '../../../services/category-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-category-create',
  standalone: false,
  styleUrl: './category-create.css',
  templateUrl: './category-create.html',
})
export class CategoryCreate {

 private categoryService=inject(CategoryService);

 private router=inject(Router);

 errors=signal<string[]>([]);

 newCategory:CreateCategory={name:""};

 createCategory(){

      this.errors.set([]);
      this.categoryService.createCategory(this.newCategory).subscribe({


        next:()=>{
          this.router.navigate(['/admin/category']);
        },
        error:(err)=>{
          const messages = err.error?.errors?.map((e:any)=>e.errorMessage) ?? ["bir hata oluştu"];
          this.errors.set(messages);
        }
      })

 }




}
