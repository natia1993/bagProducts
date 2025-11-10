import { Component, EventEmitter, inject, Output } from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductsService } from '../servisec/products.service';
import { SharedService } from '../servisec/search.service';


@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss'],
})
export class ProductsComponent {
  @Output() bags = new EventEmitter<any>(); // ტიპის გარეშე
  sales: any = [];
  constructor(private productService: ProductsService) { }
  ngOnInit(): void {
    // სერვისის საშუალებით მონაცემების მიღება
    this.sales = this.productService.getProducts();
  }
  showBag=inject(SharedService)
    get hideBag(): boolean {
    return !this.showBag.isBag;
  }
  sendData() {
    this.bags.emit(this.sales); // Emit data without the Product[] type argument
  }
   hoveredProductId: number | null = null;

  // სურათის შეცვლის ლოგიკა
  hoverOn(productId: number): void {
    this.hoveredProductId = productId;
  }

  hoverOff(): void {
    this.hoveredProductId = null;
  }

  // Проверяем, სურათი არის თუ არა ჰოვერზე
  isHovered(productId: number): boolean {
    return this.hoveredProductId === productId;
  }

}
  

