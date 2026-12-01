import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-component',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})

//export class dediğimiz an projeyi dışarıya açıyoruz. Yani başka bir componentte bu classı import edebiliriz.
export class App {

   demoText:string="Hello, Angular!";
   demoValue:number=52;

   sayac:number=0;

   arttir(){
    this.sayac++;
   }

   urunler:string[]=["Kahve","Çay","Kek","Kurabiye"];



}
