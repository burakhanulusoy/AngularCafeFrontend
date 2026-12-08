export interface Banner{

  id:string;
  title:string;
  description:string;
  imageUrl:string;


}


export interface CreateBanner{

  title:string;
  description:string;
  imageFile:File | null;

}


export interface UpdateBanner{

  id:string;
  title:string;
  description:string;
  imageFile:File | null;


}
