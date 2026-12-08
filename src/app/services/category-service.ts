import { HttpClient } from '@angular/common/http';
import { Service,inject } from '@angular/core';
import { BaseResult } from '../models/base-result';
import { Category,CategoryWithProducts,CreateCategory, UpdateCategory } from '../models/category';



@Service()
export class CategoryService {

  private httpClient=inject(HttpClient);

  private apiUrl = 'https://localhost:7250/api/categories';

  getAllCategories(){
    return this.httpClient.get<BaseResult<Category[]>>(this.apiUrl);
  }

  createCategory(category:CreateCategory)
  {
    return this.httpClient.post<BaseResult<object>>(this.apiUrl,category);
  }

  getCategoryById(id:string)
  {
    return this.httpClient.get<BaseResult<Category>>(`${this.apiUrl}/${id}`);
  }

  updateCategory(category:UpdateCategory)
  {
    return this.httpClient.put<BaseResult<object>>(this.apiUrl,category);
  }


  deleteCategory(id:string)
  {
    return this.httpClient.delete<BaseResult<object>>(`${this.apiUrl}/${id}`);
  }
  getCategoriesWithProducts() {
  return this.httpClient.get<BaseResult<CategoryWithProducts[]>>(`${this.apiUrl}/with-products`);
   }



}
