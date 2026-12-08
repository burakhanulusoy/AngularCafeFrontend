import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CategoryService } from '../../services/category-service';
import { CategoryWithProducts } from '../../models/category';

@Component({
  selector: 'app-product-showcase',
  standalone: false,
  templateUrl: './product-showcase.html',
  styleUrl: './product-showcase.css',
})
export class ProductShowcase implements OnInit {

  private categoryService = inject(CategoryService);

  protected readonly apiBaseUrl = 'https://localhost:7250';

  // Backend'den tek istekte gelen veri: kategoriler ve altındaki ürünler
  protected categories = signal<CategoryWithProducts[]>([]);
  protected isLoading = signal(true);

  // Seçili kategori: null = "Tümü"
  protected selectedCategoryId = signal<string | null>(null);

  // Sekmeler: sadece içinde ürün olan kategoriler
  protected tabs = computed(() =>
    this.categories().filter(category => category.products.length > 0)
  );

  // Ekranda gösterilecek ürünler: seçili kategoriye göre, kategori adıyla birlikte düz bir liste
  protected visibleProducts = computed(() => {
    const selectedId = this.selectedCategoryId();

    return this.categories()
      .filter(category => selectedId === null || category.id === selectedId)
      .flatMap(category =>
        category.products.map(product => ({ ...product, categoryName: category.name }))
      );
  });

  protected readonly activeTabClass = 'bg-primary text-on-primary shadow-sm';
  protected readonly passiveTabClass = 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container';

  ngOnInit(): void {
    this.categoryService.getCategoriesWithProducts().subscribe({
      next: response => {
        this.categories.set(response.data ?? []);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }

  selectCategory(categoryId: string | null): void {
    this.selectedCategoryId.set(categoryId);
  }
}
