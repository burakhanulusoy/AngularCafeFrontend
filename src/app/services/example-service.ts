import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { BaseResult } from '../models/base-result';
import { CreateExample, Example, UpdateExample } from '../models/example';

@Service()
export class ExampleService {


  private httpClient=inject(HttpClient);
  private apiBaseUrl="https://localhost:7250/api/examples";

  getAll(){
    return this.httpClient.get<BaseResult<Example[]>>(this.apiBaseUrl);
  }

  getById(id:string){
    return this.httpClient.get<BaseResult<Example>>(`${this.apiBaseUrl}/${id}`);
  }

  delete(id:string){
    return this.httpClient.delete<BaseResult<object>>(`${this.apiBaseUrl}/${id}`);
  }

  update(example:UpdateExample){

      const formData=new FormData();

      formData.append('id',example.id);
      formData.append('name',example.name);
      if(example.imageFile){
        formData.append('imageFile',example.imageFile)
      }


      return this.httpClient.put<BaseResult<object>>(this.apiBaseUrl,formData);
  }


   create(example:CreateExample){
     const formData=new FormData();

      formData.append('name',example.name);
      if(example.imageFile){
        formData.append('imageFile',example.imageFile)
      }

      return this.httpClient.post<BaseResult<object>>(this.apiBaseUrl,formData);

   }



}
