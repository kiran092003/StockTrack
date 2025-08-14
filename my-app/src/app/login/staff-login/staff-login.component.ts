import { NgIf } from '@angular/common';
import { Component, OnChanges, SimpleChanges } from '@angular/core';
import {ReactiveFormsModule,FormControl,Validators,FormGroup} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductServiceService } from '../../service/product-service.service';
import { LoginResponse } from '../../interface/api';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-staff-login',
  imports: [ReactiveFormsModule,NgIf,RouterLink],
  templateUrl: './staff-login.component.html',
  styleUrl: './staff-login.component.css'
})
export class StaffLoginComponent implements OnChanges{
  constructor(private router:Router,private productService:ProductServiceService){}

    profileForm=new FormGroup({
      username:new FormControl('',[Validators.required]),
      password:new FormControl('',[Validators.required,Validators.minLength(6)])
    })

    msg:string=''

    ngOnChanges(changes: SimpleChanges): void {
      this.unsubLogin.unsubscribe();
    }

    unsubLogin:Subscription=new Subscription();

    async confirmUserLogin() {
      const formData = this.profileForm.value;
      const admin={
        username:formData.username,
        password:formData.password
      }
      this.unsubLogin=this.productService.sendUserLoginDetails(admin).subscribe(
        (data: LoginResponse) => {
          console.log('Response:', data);
    
          if (data && data.msg === 'loged-in sucessfully' && data.token) {
            localStorage.setItem('authToken', data.token);
            localStorage.setItem('Id', data.Id);
            this.router.navigate(['/stafflogin/staff']);
          } else if(data.msg=="enter required details"||data.msg=="incorrect password"||data.msg=="sign-up"){
            this.msg=data.msg;
            this.router.navigate(['/stafflogin']);
          }
          else{
            console.error('Unexpected response format:', data);
          }
        },
        (error:any) => {
          console.error('Error:', error);
        }
      );
    }

    get username(){
      return this.profileForm.get('username');
    }
    get password(){
      return this.profileForm.get('password');
    } 
}
