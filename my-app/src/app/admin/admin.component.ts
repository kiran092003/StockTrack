import { Component, OnChanges, SimpleChanges } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { ProductServiceService } from '../service/product-service.service';
import { ProductResponse } from '../interface/api';
import { PopUpComponent } from '../pop-up/pop-up.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-admin',
  imports: [HeaderComponent,PopUpComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnChanges{
  constructor(private productService:ProductServiceService){}

  length:number|undefined=0; 

  selectedProduct: any = null;

  ngOnInit(){
    this.getproductsgt();
    this.getproductseq();
  }
  ngOnChanges(){
    this.unsubProducteq.unsubscribe();
    this.unsubProductgt.unsubscribe();
  }
  products: {
    id: string;
    image: string;
    name: string;
    quantity: number;
}[]|undefined

productseq: {
  id: string;
  image: string;
  name: string;
  quantity: number;
}[]|undefined

unsubProductgt:Subscription=new Subscription();
unsubProducteq:Subscription=new Subscription();

  getproductsgt() {
    this.unsubProductgt=this.productService.getProductDatagt().subscribe(
      (data: ProductResponse[]) => {
        console.log('Product Data:', data);
        this.length=data.length;
        this.products = data.map((item) => ({
          id: item._id, // Assuming `_id` is the unique identifier
          image: item.image,
          name: item.name,
          quantity: item.quantity,
        }));
      },
      (error:any) => {
        console.error('Error fetching product data:', error);
      }
    );
  }

  getproductseq() {
    this.unsubProducteq=this.productService.getProductDataeq().subscribe(
      (data: ProductResponse[]) => {
        console.log('Product Data:', data);
        this.productseq = data.map((item) => ({
          id: item._id, // Assuming `_id` is the unique identifier
          image: item.image,
          name: item.name,
          quantity: item.quantity,
        }));
      },
      (error:any) => {
        console.error('Error fetching product data:', error);
      }
    );
  }

  openModal(product: any) {
    this.selectedProduct = product;
    // Use Bootstrap's JavaScript API to open the modal
    const modal = document.getElementById('exampleModal');
    if (modal) {
      modal.classList.add('show');
      modal.style.display = 'block';
      modal.setAttribute('aria-hidden', 'false');
    }
  }

  closeModal() {
    const modal = document.getElementById('exampleModal');
    if (modal) {
      modal.classList.remove('show');
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden', 'true');
    }
  }

}
