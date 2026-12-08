import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  protected readonly links = [
    { label: 'Ana Sayfa',   fragment: 'hero' },
    { label: 'Ürünlerimiz', fragment: 'urunler' },
    { label: 'Tarihimiz',   fragment: 'tarihimiz' },
    { label: 'İletişim',    fragment: 'iletisim' },
  ];
}
