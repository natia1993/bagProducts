import { Component, inject, Input, ViewEncapsulation } from '@angular/core';
// import { AddCartComponent } from '../products-details/add-cart/add-cart.component';
import { CartService } from '../../app/servisec/cart.service';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SharedService } from '../../app/servisec/search.service';

@Component({
  selector: 'app-cartpage',
  imports: [CommonModule,RouterLink],
  templateUrl: './cartpage.component.html',
  styleUrl: './cartpage.component.scss',
  providers: [CurrencyPipe],
  
   
})
export class CartpageComponent {
  constructor(private cartService: CartService) {}
   quantity:number = 1;
 showBag=inject(SharedService)
    get hideBag(): boolean {
    return !this.showBag.isBag;
  }
  get cartItems() {
    return this.cartService.getCart();
  }
   increaseQuantity(item: any) {
    this.cartService.updateProductQuantityCart(item.id, item.quantity2 + 1);
    this.quantity = item.quantity2;
  }
   decreaseQuantity(item: any) {
    if (item.quantity2 > 1) {
      this.cartService.updateProductQuantityCart(item.id, item.quantity2 - 1);
      this.quantity = item.quantity2;
    }
  }
   getTotalQuantity() {
    return this.cartService.getTotalQuantity();
  }

  getTotalPrice() {
    return this.cartService.getTotalPrice();
  }
   deleteProduct(itemId: number){
    this.cartService.removeFromCart(itemId);
  }

  // isShow() {
  //   this.isAdded = !this.isAdded;
  //   this.isAddedChange.emit(this.isAdded);  // Emit the updated value to parent
  // }
}
