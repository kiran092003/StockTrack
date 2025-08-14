export interface LoginResponse {
    msg: string;
    token: string;
    Id: string;
  }

  export interface ProductResponse{
    _id: string;
    name: string;
    quantity: number;
    image: string;
    __v: number;
  }
  
  export interface AddProductResponse{
    msg:string;
  }

  export interface UserResponse{
    _id: string,
    username:string,
    password:string,
    age:number,
    state:string,
    gender:string,
    married: boolean,
    __v: number
  }