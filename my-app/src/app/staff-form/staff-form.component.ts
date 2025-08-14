import { Component,Output,EventEmitter,Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import {ReactiveFormsModule,FormControl,Validators,FormGroup, FormsModule} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductServiceService} from '../service/product-service.service';
import { DataService } from '../service/data.service';
import { LoginResponse,AddProductResponse,UserResponse } from '../interface/api';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-staff-form',
  imports: [ReactiveFormsModule,NgIf,FormsModule,CommonModule],
  templateUrl: './staff-form.component.html',
  styleUrl: './staff-form.component.css'
})
export class StaffFormComponent implements OnChanges{
  constructor(private router:Router,private productService:ProductServiceService,private dataservice:DataService){}


  profileForm=new FormGroup({
    name:new FormControl('',[Validators.required]),
    userage:new FormControl('',[Validators.required]),
    userpassword:new FormControl('',[Validators.required,Validators.minLength(6)])
  })

  state=''
  gender=''
  isMarried: boolean = false;

  States=[
    {label:'karnataka',value:'karnataka'},
    {label:'kerala',value:'Kerala'},
    {label:'Mumbai',value:'Mumbai'}
  ]

  msg:string='';

  showtabel:boolean=false

  unsubRegister:Subscription=new Subscription();
  unsubUpdate:Subscription=new Subscription();
  unsubgetUser:Subscription=new Subscription();

  ngOnChanges(changes: SimpleChanges): void {
    this.unsubRegister.unsubscribe();
    this.unsubUpdate.unsubscribe();
    this.unsubgetUser.unsubscribe();
  }

  async Register(){
    const nameValue = this.profileForm.value.name;
    const ageValue = this.profileForm.value.userage;
    const PasswordValue = this.profileForm.value.userpassword;
    const stateValue = this.state;
    const genderValue = this.gender;
    const isMarriedValue = this.isMarried;

    const formData = {
      username: nameValue,
      password:PasswordValue,
      age: ageValue,
      state: stateValue,
      gender: genderValue,
      married: isMarriedValue,
    };
    this.unsubRegister=this.productService.sendStaffSignupDetails(formData).subscribe(
      (data: LoginResponse) => {
        console.log('Response:', data);
  
        if (data && data.msg === 'Sign-up successful' && data.token) {
          this.getuser();
          this.clearForm();
          
        }else if(data.msg=="Please fill in all fields"||data.msg=="User already exists"||data.msg=="Password must be 6 characters"||data.msg=="Passwords do not match"){
          this.msg=data.msg;
          this.router.navigate(['/adminlogin/register-staff']);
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

  users: {
    id: string,
    username:string,
    password:string,
    age:number,
    state:string,
    gender:string,
    married: boolean,
  }[]|undefined


   user:{id: string,
    username: string,
    password: string,
    age: number,
    state: string,
    gender: string,
    married: boolean}|undefined;

    ngOnInit(){

      this.dataservice.user$.subscribe(users=>{
        this.user=users;
        if(this.user){
          this.profileForm.patchValue({
                name: this.user.username,
                userage: this.user.age.toString(),
                userpassword: this.user.password,
              });
                this.state = this.user.state;
                this.gender = this.user.gender;
                this.isMarried = this.user.married; 
        }
      })
    }

  getuser() {
    this.unsubgetUser=this.productService.getUsers().subscribe(
      (data: UserResponse[]) => {
        console.log('Product Data:', data);
        this.users = data.map((item) => ({
          id: item._id,
          username:item.username,
          password:item.password,
          age:item.age,
          state:item.state,
          gender:item.gender,
          married:item.married
        }));
        this.dataservice.setUsers(this.users);
        console.log("getUsers",this.users);
        
      },
      (error:any) => {
        console.error('Error fetching product data:', error);
      }
    );
  }

  clearForm() {
    this.profileForm.reset();
    this.state = '';
    this.gender = '';
    this.isMarried = false;
    this.showtabel = true;
  }

  get name(){
    return this.profileForm.get('name');
  }

  get userage(){
    return this.profileForm.get('userage');
  }

  get userpassword(){
    return this.profileForm.get('userpassword');
  }
  
  
  update(){
    const nameValue = this.profileForm.value.name;
    const ageValue = this.profileForm.value.userage;
    const PasswordValue = this.profileForm.value.userpassword;
    const stateValue = this.state;
    const genderValue = this.gender;
    const isMarriedValue = this.isMarried;
    const id=this.user?.id;

    const formData = {
      id:id,
      username: nameValue,
      password:PasswordValue,
      age: ageValue,
      state: stateValue,
      gender: genderValue,
      married: isMarriedValue,
    };
    
    this.unsubUpdate=this.productService.updateUser(formData).subscribe(
      (data:AddProductResponse)=>{
        console.log(data);
        if (data && data.msg === 'Updated successfully') {
          this.showtabel=true;
          this.getuser();
          this.clearForm();  
        }else if(data.msg=="Please fill in all fields"){
          this.msg=data.msg;
          this.router.navigate(['/adminlogin/register-staff']);
        } 
        else {
          console.error('Unexpected response format:', data);
        }
      },(error) => {
        console.error('Error:', error);
      }
    )
  }

}
