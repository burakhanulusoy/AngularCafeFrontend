import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../../../services/product-service';
import { Product } from '../../../models/product';

@Component({
  selector: 'app-product-list',
  standalone: false,
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList implements OnInit {

  private productService=inject(ProductService);
  private products = signal<Product[]>([]);
  protected apiBaseUrl="https://localhost:7250";


  ngOnInit(): void {
    this.getProductListWithCategory();
  }

  getProductListWithCategory(){

    this.productService.getWithCategoryList().subscribe(response=>{
      this.products.set(response.data ?? []) ;
    })
  }

  delete(product:Product){

    const confirmed = confirm(`${product.name} isimli ürünü silmek istiyor musunuz ?`);

    if(!confirmed) return;

    this.productService.delete(product.id).subscribe({

      next:()=>{ this.getProductListWithCategory()},
      error:()=>{ alert("Hata oluştu")}
    });





  }


}
