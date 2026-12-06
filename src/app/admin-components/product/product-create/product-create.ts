import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../../services/product-service';
import { CategoryService } from '../../../services/category-service';
import { CreateProduct } from '../../../models/product';
import { Category } from '../../../models/category';

@Component({
  selector: 'app-product-create',
  standalone: false,
  styleUrl: './product-create.css',
  templateUrl: './product-create.html',
})
export class ProductCreate implements OnInit {

  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private router = inject(Router);

  errors = signal<string[]>([]);
  categories = signal<Category[]>([]);    // ← select için kategori listesi

  newProduct: CreateProduct = {
    name: '',
    description: '',
    price: 0,
    imageFile: null,
    categoryId: ''
  };

  ngOnInit(): void {
    this.categoryService.getAllCategories().subscribe(response => {
      this.categories.set(response.data ?? []);
    });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.newProduct.imageFile = file;
  }

  createProduct() {
    this.errors.set([]);

    this.productService.create(this.newProduct).subscribe({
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
