import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { NgIf } from '@angular/common';
import {ReactiveFormsModule,FormControl,Validators,FormGroup} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductServiceService } from '../service/product-service.service';
import { AddProductResponse, ProductResponse } from '../interface/api';

@Component({
  selector: 'app-add-items',
  imports: [HeaderComponent,ReactiveFormsModule,NgIf],
  templateUrl: './add-items.component.html',
  styleUrl: './add-items.component.css'
})
export class AddItemsComponent {
  constructor(private router:Router,private productService:ProductServiceService){}

  profileForm=new FormGroup({
    name:new FormControl('',[Validators.required]),
    Quantity:new FormControl('',[Validators.required]),
    ImageUrl:new FormControl('',[Validators.required]),
  })

  get name(){
    return this.profileForm.get('name');
  }
  get Quantity(){
    return this.profileForm.get('Quantity');
  }

  get ImageUrl(){
    return this.profileForm.get('ImageUrl');
  } 
  AddItems(){
    this.addProduct(); 
  }

  msg:string=""

  addProduct(){
    const z={
      name:this.profileForm.value.name,
      quantity:this.profileForm.value.Quantity,
      image:this.profileForm.value.ImageUrl
    }
    this.productService.addItems(z).subscribe(
      (data:AddProductResponse)=>{
        console.log(data);
        if(data && data.msg=="Item added successfully"){
          this.router.navigate(['/adminlogin/admin']);
        }else if(data.msg=="Item already exists"){
          this.msg=data.msg;
        }else{
          console.error('Unexpected response format:', data);
        }
      }, 
      (error:any) => {
        console.error('Error:', error);
      }
    )
  }
}
