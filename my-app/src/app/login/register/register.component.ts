import { Component, OnChanges, SimpleChanges } from '@angular/core';
import { NgIf } from '@angular/common';
import {ReactiveFormsModule,FormControl,Validators,FormGroup} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductServiceService } from '../../service/product-service.service';
import { LoginResponse } from '../../interface/api';
import { Subscription, SubscriptionLike } from 'rxjs';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,NgIf,RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
}) 
export class RegisterComponent implements OnChanges{
  constructor(private router:Router,private productService:ProductServiceService){}

  profileForm=new FormGroup({
    name:new FormControl('',[Validators.required]),
    password:new FormControl('',[Validators.required,Validators.minLength(6)]),
    confirmPassword:new FormControl('',[Validators.required,Validators.minLength(6)]),
    email:new FormControl('',[Validators.required,Validators.maxLength(50),Validators.pattern('[_A-Za-z0-9-\+]+(\.[_A-Za-z0-9-]+)*@[A-Za-z0-9-]+(\.[A-Za-z0-9]+)*(\.[A-Za-z]{2,})$')])
  })

  msg:string='';

  ngOnChanges(changes: SimpleChanges): void {
    this.unsubSigup.unsubscribe();
  }

  unsubSigup:Subscription=new Subscription();

  async confirmSignUp(){
    const formData = this.profileForm.value;
    const x={
      username:formData.name,
      email:formData.email,
      password:formData.password,
      confirmPassword:formData.confirmPassword
    }
    this.unsubSigup=this.productService.sendSignupDetails(x).subscribe(
      (data: LoginResponse) => {
        console.log('Response:', data);
  
        if (data && data.msg === 'Sign-up successful' && data.token) {
          this.router.navigate(['/adminlogin']);
        }else if(data.msg=="Please fill in all fields"||data.msg=="User already exists"||data.msg=="Password must be 6 characters"||data.msg=="Passwords do not match"){
          this.msg=data.msg;
          this.router.navigate(['/adminlogin/register']);
        } 
        else {
          console.error('Unexpected response format:', data);
        }
      },
      (error) => {
        console.error('Error:', error);
      }
    );
  }

  get name(){
    return this.profileForm.get('name');
  }
  get password(){
    return this.profileForm.get('password');
  }

  get email(){
    return this.profileForm.get('email');
  }
  get confirmPassword(){
    return this.profileForm.get('confirmPassword');
  }
}
