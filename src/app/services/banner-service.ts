import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { BaseResult } from '../models/base-result';
import { Banner, CreateBanner, UpdateBanner } from '../models/banner';


@Service()
export class BannerService {

   protected apiBaseUrl="https://localhost:7250/api/banners"

   protected httpClient = inject(HttpClient);

   getAll(){
   return this.httpClient.get<BaseResult<Banner[]>>(this.apiBaseUrl);
   }

   getById(id:string){
    return this.httpClient.get<BaseResult<Banner>>(`${this.apiBaseUrl}/${id}`);
   }


   delete(id:string){
    return this.httpClient.delete<BaseResult<object>>(`${this.apiBaseUrl}/${id}`);
   }


   cretae(createBanner:CreateBanner){

    const formData=new FormData();

    formData.append('title',createBanner.title);
    formData.append('description',createBanner.description);

    if(createBanner.imageFile){
    formData.append('imageFile',createBanner.imageFile);

    }

     return this.httpClient.post<BaseResult<object>>(this.apiBaseUrl,formData);
   }

   update(updateBanner:UpdateBanner){

    const formData=new FormData();
  formData.append('id', updateBanner.id);          // ← eksik olan satır

    formData.append('title',updateBanner.title);
    formData.append('description',updateBanner.description);

    if(updateBanner.imageFile)
    {
    formData.append('imageFile',updateBanner.imageFile);
    }

     return this.httpClient.put<BaseResult<object>>(this.apiBaseUrl,formData);


   }






}
