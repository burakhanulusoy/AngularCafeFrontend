import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { BaseResult } from '../models/base-result';
import { CreateProduct, Product, UpdateProduct } from '../models/product';

@Service()
export class ProductService {

  private httpClient = inject(HttpClient);

  private apiUrl = 'https://localhost:7250/api/products';   // ← 1

  getWithCategoryList() {
    return this.httpClient.get<BaseResult<Product[]>>(`${this.apiUrl}/with-category`);
  }

  getById(id: string) {
    return this.httpClient.get<BaseResult<Product>>(`${this.apiUrl}/${id}`);
  }

  create(product: CreateProduct) {
    const formData = new FormData();
    formData.append('name', product.name);
    formData.append('price', product.price.toString());
    formData.append('description', product.description);
    if (product.categoryId) {
    formData.append('categoryId', product.categoryId);
  }
    if (product.imageFile) {
      formData.append('imageFile', product.imageFile);
    }
    return this.httpClient.post<BaseResult<object>>(this.apiUrl, formData);   // ← 2
  }

  update(product: UpdateProduct) {
    const formData = new FormData();
    formData.append('id', product.id);
    formData.append('name', product.name);
    formData.append('price', product.price.toString());
    formData.append('description', product.description);
    formData.append('categoryId', product.categoryId);
    if (product.imageFile) {
      formData.append('imageFile', product.imageFile);
    }
    return this.httpClient.put<BaseResult<object>>(this.apiUrl, formData);    // ← 2
  }

  delete(id: string) {
    return this.httpClient.delete<BaseResult<object>>(`${this.apiUrl}/${id}`);  // ← 3
  }
}
