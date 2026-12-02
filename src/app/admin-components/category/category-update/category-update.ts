import { ActivatedRoute, Router } from '@angular/router';
import { CategoryService } from './../../../services/category-service';
import { Component, inject, OnInit, signal } from '@angular/core';
import { BaseResult } from '../../../models/base-result';
import { UpdateCategory } from '../../../models/category';

@Component({
  selector: 'app-category-update',
  standalone: false,
  styleUrl: './category-update.css',
  templateUrl: './category-update.html',
})
export class CategoryUpdate implements OnInit {


  private categoryService=inject(CategoryService);
  private router=inject(Router);
  private route=inject(ActivatedRoute);

  errors=signal<string[]>([]);

  category=signal<UpdateCategory>({id:"",name:""});


ngOnInit(): void {

    const id=this.route.snapshot.paramMap.get('id')!;

    this.categoryService.getCategoryById(id).subscribe(response=>{


      if(response.data){
        this.category.set({id:response.data.id,name:response.data.name});
      }
    });

  }

   updateCategory(){

     this.errors.set([]);

     this.categoryService.updateCategory(this.category()).subscribe({



     next:()=>{
      this.router.navigate(['/admin/category']);
     } ,
     error:(err)=>{

      const message=err.error?.errors?.map((e:any)=>e.errorMessage)??["Bir hata oluştu"];

      this.errors.set(message);
     }
     });


   }

}
