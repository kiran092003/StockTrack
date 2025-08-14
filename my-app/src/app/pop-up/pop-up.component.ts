import { NgIf } from '@angular/common';
import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {ReactiveFormsModule,FormControl,Validators,FormGroup} from '@angular/forms';
import { NgModel } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductResponse } from '../interface/api';
import { ProductServiceService } from '../service/product-service.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-pop-up',
  standalone: true,
  templateUrl: './pop-up.component.html',
  styleUrl: './pop-up.component.css',
  imports:[ReactiveFormsModule,NgIf]
})

export class PopUpComponent implements OnChanges{

  constructor(private route:Router,private productservice:ProductServiceService){}
   
  @Input() product: {
    id: string;
    image: string;
    name: string;
    quantity: number;
  } | undefined;

  profileForm=new FormGroup({
    quantity:new FormControl('',[Validators.required]),
  })

  get quantity(){
    return this.profileForm.get('quantity');
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.unsubUpdatequan.unsubscribe();
  }

  @Output() quantityUpdated = new EventEmitter<any>();
  @Output() closeModal = new EventEmitter<void>(); 

  newQuantity: string|null|undefined = '';



  updateQuantity() {
    this.newQuantity=this.profileForm.value.quantity;
    this.profileForm.reset();
    this.onClose();
    this.modifyQuantity();
    window.location.reload();
  }

  onClose() {
    this.profileForm.reset();
    this.closeModal.emit();
  }

  unsubUpdatequan:Subscription=new Subscription();

  modifyQuantity(){
    const z={
      quantity:this.newQuantity,
      action:'inc',
      id:this.product?.id
    }
    this.unsubUpdatequan=this.productservice.updateQuantity(z).subscribe(
      (data:ProductResponse)=>{
        console.log(data);
      }
    )
  }
}