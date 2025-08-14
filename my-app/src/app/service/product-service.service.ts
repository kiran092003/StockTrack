import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient,HttpHeaders,HttpParams } from '@angular/common/http';
import { LoginResponse,ProductResponse,AddProductResponse, UserResponse} from '../interface/api';

@Injectable({
  providedIn: 'root'
})
export class ProductServiceService {

  constructor(private http:HttpClient) { }
 
  //Event emitter-it will return  data only if there is someone to use the data. 
  sendLoginDetails(admin: { username: string|null|undefined, password: string|null|undefined }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('http://localhost:8000/api/v1/adminlogin', admin);
  }

  sendSignupDetails(x: { username: string|null|undefined,email:string|null|undefined,password: string|null|undefined,confirmPassword:string|null|undefined }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('http://localhost:8000/api/v1/adminSignup', x);
  }

  sendUserLoginDetails(admin: { username: string|null|undefined, password: string|null|undefined }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('http://localhost:8000/api/v1/userlogin', admin);
  }

  sendStaffSignupDetails(x: { username: string|null|undefined,password: string|null|undefined,age:string|null|undefined,state:string,gender:string,married:boolean }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('http://localhost:8000/api/v1/usersignup', x);
  }

  getProductDatagt(): Observable<ProductResponse[]> {
    return this.http.get<ProductResponse[]>('http://localhost:8000/api/v1/getProductsgt');
  }

  getUsers(): Observable<UserResponse[]> {
    return this.http.get<UserResponse[]>('http://localhost:8000/api/v1/getallusers');
  }

  getProductDataeq(): Observable<ProductResponse[]> {
    return this.http.get<ProductResponse[]>('http://localhost:8000/api/v1/getProductseq');
  }

  getSoldProductData(): Observable<ProductResponse[]> {
    return this.http.get<ProductResponse[]>('http://localhost:8000/api/v1/getSoldProducts');
  }

  updateQuantity(z:{quantity:string|null|undefined,action:string,id:string|undefined}):Observable<ProductResponse>{
    return this.http.post<ProductResponse>(`http://localhost:8000/api/v1/UpdateQuantity/${z.id}`,z)
  }

  addItems(w:{name:string|null|undefined,quantity:string|null|undefined,image:string|null|undefined}):Observable<AddProductResponse>{
    return this.http.post<AddProductResponse>('http://localhost:8000/api/v1/addProducts',w)
  }

  updateUser(w:{id:string|undefined,username: string|null|undefined,password: string|null|undefined,age:string|null|undefined,state:string,gender:string,married:boolean}):Observable<AddProductResponse>{
    return this.http.post<AddProductResponse>('http://localhost:8000/api/v1/updateuser',w)
  }

}
