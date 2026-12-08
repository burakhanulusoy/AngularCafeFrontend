import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { BaseResult } from '../models/base-result';
import { Contact, CreateContact, UpdateContact } from '../models/contact';
import { UpdateBanner } from '../models/banner';

@Service()
export class ContactService {

  protected apiBaseUrl ="https://localhost:7250/api/contacts";
  protected  httpClient=inject(HttpClient);

  getAll(){
    return this.httpClient.get<BaseResult<Contact[]>>(this.apiBaseUrl);
  }
  getById(id:string){
    return this.httpClient.get<BaseResult<Contact>>(`${this.apiBaseUrl}/${id}`);
  }
  delete(id:string){
    return this.httpClient.delete<BaseResult<object>>(`${this.apiBaseUrl}/${id}`);
  }
  update(updateContact:UpdateContact){
    return this.httpClient.put<BaseResult<object>>(this.apiBaseUrl,updateContact);
  }
  create(createContact:CreateContact){
    return this.httpClient.post<BaseResult<object>>(this.apiBaseUrl,createContact);
  }




}
