import { Component, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import {ReactiveFormsModule,FormControl,Validators,FormGroup, FormsModule} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductServiceService } from '../service/product-service.service';
import { AddProductResponse, LoginResponse,UserResponse } from '../interface/api';
import { TabelComponent } from '../tabel/tabel.component';
import { StaffFormComponent } from '../staff-form/staff-form.component';
import { DataService } from '../service/data.service';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-resgister-staff',
  imports: [ReactiveFormsModule,NgIf,TabelComponent,FormsModule,CommonModule,StaffFormComponent],
  templateUrl: './resgister-staff.component.html',
  styleUrl: './resgister-staff.component.css'
})
export class ResgisterStaffComponent implements OnChanges{
  constructor(private router:Router,private productService:ProductServiceService,private dataservice:DataService){}

  unsubRegister:Subscription=new Subscription();

  ngOnChanges(changes: SimpleChanges): void {
    this.unsubRegister.unsubscribe();
  }

  ngOnInit(){
    this.unsubRegister=this.dataservice.users$.subscribe(users=>{
      if(users.length>0){
        this.showtabel=true;
        console.log(users);
        
      }
    })
  }

  showtabel:boolean=false;
  


}
