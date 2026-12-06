import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../services/product-service';
import { CategoryService } from '../../../services/category-service';
import { UpdateProduct } from '../../../models/product';
import { Category } from '../../../models/category';

@Component({
  selector: 'app-product-update',
  standalone: false,
  styleUrl: './product-update.css',
  templateUrl: './product-update.html',
})
export class ProductUpdate implements OnInit {

  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  apiBaseUrl = 'https://localhost:7250';

  errors = signal<string[]>([]);
  categories = signal<Category[]>([]);

  product = signal<UpdateProduct>({
    id: '', name: '', description: '', price: 0, imageFile: null, categoryId: ''
  });

  currentImageUrl = signal<string>('');

  ngOnInit(): void {
    // 1. Select için kategori listesini getir
    this.categoryService.getAllCategories().subscribe(response => {
      this.categories.set(response.data ?? []);
    });

    // 2. Düzenlenecek ürünü getir
    const id = this.route.snapshot.paramMap.get('id')!;

    this.productService.getById(id).subscribe(response => {
      if (response.data) {
        this.product.set({
          id: response.data.id,
          name: response.data.name,
          description: response.data.description,
          price: response.data.price,
          imageFile: null,
          categoryId: response.data.categoryId
        });
        this.currentImageUrl.set(response.data.imageUrl);
      }
    });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.product().imageFile = file;
  }

  updateProduct() {
    this.errors.set([]);

    this.productService.update(this.product()).subscribe({
      next: () => {
        this.router.navigate(['/admin/product']);
      },
      error: (err) => {
        const messages = err.error?.errors?.map((e: any) => e.errorMessage) ?? ["Bir hata oluştu"];
        this.errors.set(messages);
      }
    });
  }
}
