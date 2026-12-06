import { Category } from "./category";

export interface Product{

 id:string;
 name:string;
 price:number;
 description:string;
 imageUrl:string;
 category:Category;
 categoryId:string;
}

export interface CreateProduct{

  name:string;
  price:number;
  description:string;
  imageFile:File | null;
  categoryId:string;
}

export interface UpdateProduct{

  id:string;
  name:string;
  price:number;
  description:string;
  imageFile:File | null;
  categoryId:string;


}


