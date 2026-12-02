import { Component, inject, OnInit, signal } from '@angular/core';
import { CategoryService } from '../../../services/category-service';
import { Category } from '../../../models/category';

@Component({
  selector: 'app-category-list',
  standalone: false,
  styleUrl: './category-list.css',
  templateUrl: './category-list.html',
})
export class CategoryList implements  OnInit {


  private categoryService = inject(CategoryService);

  categories=signal<Category[]>([]);

  ngOnInit(): void {
    this.getCategoriesList();
  }

  getCategoriesList(){


     this.categoryService.getAllCategories().subscribe(response=>{

      this.categories.set(response.data ?? []);
     })

  }

  deleteCategory(category:Category){


     const confirmed =confirm(`"${category.name}" kategorisi silinsin mi ? `);

     if(!confirmed)
                 return;

     this.categoryService.deleteCategory(category.id).subscribe({



      next:()=>{


        this.getCategoriesList();
      } ,


      error:()=>{
        alert("Kategori silinemedi");
      }
     });


  }







}
