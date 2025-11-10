import { Component, inject } from '@angular/core';
import { SharedService } from '../../app/servisec/search.service';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../app/servisec/products.service';
import { FormsModule } from '@angular/forms';

interface Product {
  id: number;
  imgBag: string;
  imgCover: string;
  discountPrice: boolean;
  quantity: number;
  color:string
}

@Component({
  selector: 'app-search',
  imports: [CommonModule, FormsModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent {
   showBag=inject(SharedService)
    get isBag(): boolean {
    return this.showBag.isBag;
  }
 searchColor: string = '';
  productService=inject(ProductsService)

   searchBag() {
    this.showBag.hideBag(); // Set isBag to true
  }

  products:Product[]= this.productService.getProducts()
  get filteredByColorProducts(): Product[] {
  return this.products.filter(product =>
    product.color.toLowerCase().includes(this.searchColor.toLowerCase()) // თუ ფერის სახელში შედის ძებნის სიტყვა
  );
}
 
} 
