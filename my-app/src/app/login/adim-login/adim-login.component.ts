import { Component, OnChanges, SimpleChanges } from '@angular/core';
import { NgIf } from '@angular/common';
import {ReactiveFormsModule,FormControl,Validators,FormGroup} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductServiceService } from '../../service/product-service.service';
import { LoginResponse } from '../../interface/api';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-adim-login',
  imports: [ReactiveFormsModule,RouterLink,NgIf],
  templateUrl: './adim-login.component.html',
  styleUrl: './adim-login.component.css'
})
export class AdimLoginComponent implements OnChanges{

    constructor(private router:Router,private productService:ProductServiceService){}

    profileForm=new FormGroup({
      username:new FormControl('',[Validators.required]),
      password:new FormControl('',[Validators.required])
    })

    msg:string='';

    ngOnInit(){
      console.log(this.msg);
      
    }

    ngOnChanges(changes: SimpleChanges): void {
      this.unsubLogin.unsubscribe();
    }

    unsubLogin:Subscription=new Subscription();

    //Observer who will get notify when data comes through subscribe
    async confirmAdminLogin() {
      const formData = this.profileForm.value;
      const admin={
        username:formData.username,
        password:formData.password
      }
      this.unsubLogin=this.productService.sendLoginDetails(admin).subscribe(
        //next
        (data: LoginResponse) => {
          console.log('Response:', data);
    
          if (data && data.msg === 'loged-in sucessfully' && data.token) {
            localStorage.setItem('authToken', data.token);
            localStorage.setItem('Id', data.Id);
            this.router.navigate(['/adminlogin/admin']);
          } else if(data.msg=="enter required details"||data.msg=="incorrect password"||data.msg=="sign-up"){
            this.msg=data.msg;
            this.router.navigate(['/adminlogin']);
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