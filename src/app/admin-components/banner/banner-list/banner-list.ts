import { Component, inject, OnInit, signal } from '@angular/core';
import { BannerService } from '../../../services/banner-service';
import { Banner } from '../../../models/banner';

@Component({
  selector: 'app-banner-list',
  standalone: false,
  styleUrl: './banner-list.css',
  templateUrl: './banner-list.html',
})
export class BannerList implements OnInit {

  protected bannerService=inject(BannerService);

  banners=signal<Banner[]>([]);

  protected apiBaseUrl="https://localhost:7250";

  ngOnInit(): void {
    this.getBannerList();
  }


  getBannerList(){

    this.bannerService.getAll().subscribe(response=>{
      this.banners.set(response.data ?? [])
    })
  }


  deleteBanner(banner:Banner){

    const confirmed = confirm(`${banner.title} başlıklı banner silmek istediğinize emin misiniz ?`);

    if(!confirmed) return;

    this.bannerService.delete(banner.id).subscribe({
      next:()=>{this.getBannerList()},
      error:()=>{alert("Hata oluştu.")}
    });

  }



}
