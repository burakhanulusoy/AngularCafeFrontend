import { Component, inject, signal } from '@angular/core';
import { BannerService } from '../../../services/banner-service';
import { Router } from '@angular/router';
import { CreateBanner } from '../../../models/banner';

@Component({
  selector: 'app-banner-create',
  standalone: false,
  styleUrl: './banner-create.css',
  templateUrl: './banner-create.html',
})
export class BannerCreate  {

  protected bannerService=inject(BannerService);
  protected router=inject(Router);

  errors=signal<string[]>([]);
  newBanner:CreateBanner = {title:'',description:'',imageFile:null};

  onFileSelected(event:Event){
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0]  ?? null;
    this.newBanner.imageFile=file;
  }

   createBanner(){

    this.errors.set([]);

    this.bannerService.cretae(this.newBanner).subscribe({

     next:()=>{
      this.router.navigate(['/admin/banner']);
     },
     error:(err)=>{
      const messages = err.error?.errors?.map((e:any)=>e.errorMessage ?? "Bir hata oluştu.");
      this.errors.set(messages);
     }
    })
   }





}
