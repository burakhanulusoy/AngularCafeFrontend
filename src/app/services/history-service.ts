import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { BaseResult } from '../models/base-result';
import { History, CreateHistory, UpdateHistory } from '../models/history';

@Service()
export class HistoryService {

  private httpClient = inject(HttpClient);

  private apiUrl = 'https://localhost:7250/api/histories';

  // GET /api/histories → bütün kayıtlar
  getAll() {
    return this.httpClient.get<BaseResult<History[]>>(this.apiUrl);
  }

  // GET /api/histories/{id} → tek kayıt
  getById(id: string) {
    return this.httpClient.get<BaseResult<History>>(`${this.apiUrl}/${id}`);
  }

  // POST /api/histories → yeni kayıt (form-data, resim zorunlu)
  create(history: CreateHistory) {
    const formData = new FormData();
    formData.append('description', history.description);
    formData.append('createdYear', history.createdYear);
    formData.append('mainDescription', history.mainDescription);
    formData.append('description2', history.description2);
    if (history.imageFile) {
      formData.append('imageFile', history.imageFile);
    }
    return this.httpClient.post<BaseResult<object>>(this.apiUrl, formData);
  }

  // PUT /api/histories → güncelleme (form-data, resim isteğe bağlı)
  update(history: UpdateHistory) {
    const formData = new FormData();
    formData.append('id', history.id);
    formData.append('description', history.description);
    formData.append('createdYear', history.createdYear);
    formData.append('mainDescription', history.mainDescription);
    formData.append('description2', history.description2);
    if (history.imageFile) {
      formData.append('imageFile', history.imageFile);
    }
    return this.httpClient.put<BaseResult<object>>(this.apiUrl, formData);
  }

  // DELETE /api/histories/{id} → silme
  delete(id: string) {
    return this.httpClient.delete<BaseResult<object>>(`${this.apiUrl}/${id}`);
  }
}
