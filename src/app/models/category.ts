export interface Category{

 id:string;
 name:string;
}

export interface CreateCategory{
  name:string;
}

export interface UpdateCategory {
  id: string;
  name: string;
}

export interface CategoryProduct {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

export interface CategoryWithProducts {
  id: string;
  name: string;
  products: CategoryProduct[];
}
