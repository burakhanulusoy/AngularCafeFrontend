import { Component, inject, OnInit, signal } from '@angular/core';
import { BannerService } from '../../../services/banner-service';
import { ActivatedRoute, Router } from '@angular/router';
import { UpdateBanner } from '../../../models/banner';

@Component({
  selector: 'app-banner-update',
  standalone: false,
  styleUrl: './banner-update.css',
  templateUrl: './banner-update.html',
})
export class BannerUpdate implements OnInit {

  protected bannerService=inject(BannerService);
  protected router = inject(Router);
  protected route = inject(ActivatedRoute);

  protected apiBaseUrl="https://localhost:7250";

  errors=signal<string[]>([]);

  updateBanner=signal<UpdateBanner>({id:'',description:'',title:'',imageFile:null})

  currentImageUrl = signal<string>('');

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id')!;
    this.bannerService.getById(id).subscribe(response=>{
      if(response.data)
      {
        this.updateBanner.set({
          id:response.data.id,
          description:response.data.description,
          title:response.data.title,
          imageFile:null
        });
        this.currentImageUrl.set(response.data.imageUrl);
      }
    })


  }


  onFileSelected(event:Event){

    const input=event.target as HTMLInputElement;
    const file =input.files?.[0] ?? null;
    this.updateBanner().imageFile =file;

  }

   UpdateBanner(){
      this.errors.set([]);

    this.bannerService.update(this.updateBanner()).subscribe({
      next:()=>{this.router.navigate(['/admin/banner'])},
      error:(err)=>{
        const messages = err.error?.errors?.map((e:any)=>e.errorMessage ?? ["bir hata oluştu"])
        this.errors.set(messages);
      }

    });

   }




}
