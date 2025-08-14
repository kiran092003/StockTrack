import { Component, OnChanges, SimpleChanges } from '@angular/core';
import { ProductServiceService} from '../service/product-service.service';
import { StaffHeaderComponent } from '../staff-header/staff-header.component';
import { ProductResponse } from '../interface/api';
import { PopUpstaffComponent } from '../pop-upstaff/pop-upstaff.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-staff',
  imports: [StaffHeaderComponent,PopUpstaffComponent],
  templateUrl: './staff.component.html',
  styleUrl: './staff.component.css'
})
export class StaffComponent implements OnChanges{
  constructor(private productService:ProductServiceService){}

  length:number|undefined=0; 

  selectedProduct: any = null;

  ngOnInit(){
    this.getproductsgt();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.unsubgetproduct.unsubscribe();
  }

  products: {
    id: string;
    image: string;
    name: string;
    quantity: number;
}[]|undefined

unsubgetproduct:Subscription=new Subscription();

  getproductsgt() {
    this.unsubgetproduct=this.productService.getProductDatagt().subscribe(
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
