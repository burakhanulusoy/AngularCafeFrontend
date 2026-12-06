import { Component, inject, signal } from '@angular/core';
import { ExampleService } from '../../../services/example-service';
import { Router } from '@angular/router';
import { CreateExample } from '../../../models/example';

@Component({
  selector: 'app-example-create',
  standalone: false,
  styleUrl: './example-create.css',
  templateUrl: './example-create.html',
})
export class ExampleCreate {


  protected exampleService=inject(ExampleService);

  protected router = inject(Router);

  errors=signal<string[]>([]);

  newExample:CreateExample={ name:"",imageFile:null};

  onFileSelected(event:Event){

    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.newExample.imageFile=file;
  }


  createExample(){
    this.errors.set([]);

    this.exampleService.create(this.newExample).subscribe({
      next:()=>{
        this.router.navigate(["admin/example"])
      },
      error:(err)=>{
        const messages = err.error?.errors?.map((e:any)=>
          e.errorMessage) ??  ("Hata oluştu");
        this.errors.set(messages);

      }
    })



  }



}
