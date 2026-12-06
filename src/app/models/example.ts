export interface Example{

  id:string;
  name:string;
  imageUrl:string;
}

export interface CreateExample{

   name:string;
   imageFile:File|null;

   /*
       !! bu null koyma sebebimiz ilk newlerken değer atamasında null dıyouruz o sebepten
   */

}

export interface UpdateExample{

   id:string;
   imageFile:File | null;
   name:string;
}
