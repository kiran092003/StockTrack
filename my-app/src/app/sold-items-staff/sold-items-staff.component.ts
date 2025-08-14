import { Component, OnChanges, SimpleChanges } from '@angular/core';
import { StaffHeaderComponent } from '../staff-header/staff-header.component';
import { ProductServiceService } from '../service/product-service.service';
import { ProductResponse } from '../interface/api';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-sold-items-staff',
  imports: [StaffHeaderComponent],
  templateUrl: './sold-items-staff.component.html',
  styleUrl: './sold-items-staff.component.css'
})
export class SoldItemsStaffComponent implements OnChanges{
  constructor(private productService:ProductServiceService){}

  products: {
    id: string;
    image: string;
    name: string;
    quantity: number;
}[]|undefined

length:number|undefined=0;

ngOnInit(){
  this.getproductsSold();
}

ngOnChanges(changes: SimpleChanges): void {
  this.unsubSoldItems.unsubscribe();
}

unsubSoldItems:Subscription=new Subscription();

getproductsSold() {
  this.unsubSoldItems=this.productService.getSoldProductData().subscribe(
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

  
}
