export interface BaseResult<T>
{

   data: T | null;
   errors:ErrorItem[];
   isSuccessful:boolean;



}

export interface ErrorItem
{
  propertyName: string;
  errorMessage: string;
}
