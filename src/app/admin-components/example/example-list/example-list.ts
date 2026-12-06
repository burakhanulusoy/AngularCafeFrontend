import { Component, inject, OnInit, signal } from '@angular/core';
import { ExampleService } from '../../../services/example-service';
import { Example } from '../../../models/example';

@Component({
  selector: 'app-example-list',
  standalone: false,
  styleUrl: './example-list.css',
  templateUrl: './example-list.html',
})
export class ExampleList implements OnInit {

  protected exampleService = inject(ExampleService);

  examples=signal<Example[]>([]);

  private apiBaseUrl = 'https://localhost:7250';


  ngOnInit(): void {
    this.getExamples();
  }

   getExamples(){
    this.exampleService.getAll().subscribe(response=>{
      this.examples.set(response.data ?? []);
    })
   }


   deleteHistory(example:Example){

      const confirmed = confirm(`${example.name} isimli example silmek istiyor musunuz ?`);

      if(!confirmed) return;

      this.exampleService.delete(example.id).subscribe({



         next:()=>{
          this.getExamples();
         }  ,
         error:()=>{

             alert("hata oluştu");

         }
      })


   }

}
