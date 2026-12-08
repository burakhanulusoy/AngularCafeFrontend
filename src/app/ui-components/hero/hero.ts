import { Component, inject, OnInit, signal } from '@angular/core';
import { BannerService } from '../../services/banner-service';
import { Banner } from '../../models/banner';

@Component({
  selector: 'app-hero',
  standalone: false,
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements OnInit {

  private bannerService = inject(BannerService);

  protected readonly apiBaseUrl = 'https://localhost:7250';

  protected banner = signal<Banner | null>(null);

  ngOnInit(): void {
    this.bannerService.getAll().subscribe(response => {
      const banners = response.data ?? [];
      this.banner.set(banners[0] ?? null);
    });
  }
}
