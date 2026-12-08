import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseResult } from '../models/base-result';
import { CreateMessage, Message, MessageDetail, UpdateMessageStatus } from '../models/message';

@Service()
export class MessageService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:7250/api/messages';

  getAll(): Observable<BaseResult<Message[]>> {
    return this.http.get<BaseResult<Message[]>>(this.apiUrl);
  }

  getById(id: string): Observable<BaseResult<MessageDetail>> {
    return this.http.get<BaseResult<MessageDetail>>(`${this.apiUrl}/${id}`);
  }

  create(message: CreateMessage): Observable<BaseResult<object>> {
    return this.http.post<BaseResult<object>>(this.apiUrl, message);
  }

  updateStatus(message: UpdateMessageStatus): Observable<BaseResult<object>> {
    return this.http.patch<BaseResult<object>>(`${this.apiUrl}/status`, message);
  }

  delete(id: string): Observable<BaseResult<object>> {
    return this.http.delete<BaseResult<object>>(`${this.apiUrl}/${id}`);
  }
}
